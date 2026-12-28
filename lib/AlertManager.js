import * as array from '@barchart/common-js/lang/array.js';
import * as assert from '@barchart/common-js/lang/assert.js';
import * as is from '@barchart/common-js/lang/is.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import Event from '@barchart/common-js/messaging/Event.js';
import * as object from '@barchart/common-js/lang/object.js';
import * as promise from '@barchart/common-js/lang/promise.js';
import TimeMap from '@barchart/common-js/collections/specialized/TimeMap.js';

import EndpointBuilder from '@barchart/common-js/api/http/builders/EndpointBuilder.js';
import ErrorInterceptor from '@barchart/common-js/api/http/interceptors/ErrorInterceptor.js';
import Gateway from '@barchart/common-js/api/http/Gateway.js';
import ProtocolType from '@barchart/common-js/api/http/definitions/ProtocolType.js';
import ResponseInterceptor from '@barchart/common-js/api/http/interceptors/ResponseInterceptor.js';
import VerbType from '@barchart/common-js/api/http/definitions/VerbType.js';

import convertBaseCodeToUnitCode from '@barchart/marketdata-api-js/lib/utilities/convert/baseCodeToUnitCode.js';
import formatPrice from '@barchart/marketdata-api-js/lib/utilities/format/price.js';
import valueParser from '@barchart/marketdata-api-js/lib/utilities/parse/ddf/value.js';

import validate from './data/validators/validate.js';

import AdapterBase from './adapters/AdapterBase.js';
import JwtProvider from './security/JwtProvider.js';

import Configuration from './common/Configuration.js';

import { version } from './index.js';

const DEFAULT_SECURE_PORT = 443;
const CONNECTION_TIMEOUT_MILLISECONDS = 10000;

/**
 * The **central component of the SDK**, responsible for connecting to Barchart's Alerting
 * Service, creating new alerts, querying existing alerts, and monitoring the status of
 * existing alerts.
 *
 * @public
 * @exported
 * @extends {Disposable}
 * @param {String} host - Barchart Alerting Service's hostname.
 * @param {Number} port - Barchart Alerting Service's TCP port number.
 * @param {Boolean} secure - If true, the transport layer will use encryption (e.g. HTTPS, WSS, etc).
 * @param {Function} adapterClazz - The transport strategy. Specifically, the constructor function for a class extending {@link AdapterBase}.
 */
export default class AlertManager extends Disposable {
	static #instrumentLookupCache = new TimeMap(60 * 60 * 1000);
	static #instrumentLookupEndpoints = new Map();

	#host;
	#port;
	#secure;

	#adapter;
	#adapterClazz;
	#connectingAdapter;
	#pendingConnection;

	#alertSubscriptionMap;
	#triggerSubscriptionMap;
	#templateSubscriptionMap;

	#connectionChangedEvent;

	constructor(host, port, secure, adapterClazz) {
		super();

		assert.argumentIsRequired(host, 'host', String);
		assert.argumentIsRequired(port, 'port', Number);
		assert.argumentIsRequired(secure, 'secure', Boolean);
		assert.argumentIsRequired(adapterClazz, 'adapterClazz', Function);

		if (!is.extension(AdapterBase, adapterClazz)) {
			throw new Error('The "adapterClazz" argument must be the constructor for a class which extends AdapterBase.');
		}

		this.#host = host;
		this.#port = port;
		this.#secure = secure;

		this.#adapter = null;
		this.#adapterClazz = adapterClazz;
		this.#connectingAdapter = null;
		this.#pendingConnection = null;

		this.#alertSubscriptionMap = { };
		this.#triggerSubscriptionMap = { };
		this.#templateSubscriptionMap = { };

		this.#connectionChangedEvent = new Event(this);
	}

	/**
	 * Attempts to establish a connection to the backend. This function should be invoked
	 * immediately following instantiation. Once the resulting promise resolves, a
	 * connection has been established and other instance methods can be used.
	 *
	 * @public
	 * @async
	 * @param {JwtProvider} jwtProvider - Your implementation of {@link JwtProvider}.
	 * @returns {Promise<AlertManager>}
	 */
	async connect(jwtProvider) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');

		this.#checkDispose('connect');

		if (this.#adapter !== null) {
			return this;
		}

		if (this.#pendingConnection !== null) {
			return this.#pendingConnection;
		}

		let resolveAttempt;
		const attempt = new Promise((resolve) => {
			resolveAttempt = resolve;
		});

		this.#pendingConnection = attempt;
		resolveAttempt(this.#connectAdapter(jwtProvider));

		return attempt;
	}

	async #connectAdapter(jwtProvider) {
		try {
			const AdapterClazz = this.#adapterClazz;
			const adapter = new AdapterClazz(this.#host, this.#port, this.#secure, this.#onAlertCreated.bind(this), this.#onAlertMutated.bind(this), this.#onAlertDeleted.bind(this), this.#onAlertTriggered.bind(this), this.#onTriggersCreated.bind(this), this.#onTriggersMutated.bind(this), this.#onTriggersDeleted.bind(this), this.#onTemplateCreated.bind(this), this.#onTemplateMutated.bind(this), this.#onTemplateDeleted.bind(this), this.#onConnectionStatusChanged.bind(this));
			this.#connectingAdapter = adapter;

			this.#checkDispose('connect');
			await promise.timeout(adapter.connect(jwtProvider), CONNECTION_TIMEOUT_MILLISECONDS, 'Alert service is temporarily unavailable. Please try again later.');

			this.#checkDispose('connect');

			this.#adapter = adapter;

			return this;
		} catch (error) {
			try {
				this.#connectingAdapter?.dispose();
			} catch {
				console.error('Unable to dispose the adapter after connecting failed.');
			}

			throw error;
		} finally {
			this.#connectingAdapter = null;
			this.#pendingConnection = null;
		}
	}

	/**
	 * Registers a callback which will be invoked when the status of the
	 * connection to the remote service changes. The callback will be invoked
	 * with one of four possible values: connecting, connected, disconnecting,
	 * disconnected.
	 *
	 * @public
	 * @param {Callbacks.ConnectionStatusChangedCallback} connectionStatusChangedCallback
	 * @returns {Disposable}
	 */
	subscribeConnectionStatus(connectionStatusChangedCallback) {
		return this.#connectionChangedEvent.register(connectionStatusChangedCallback);
	}

	/**
	 * Gets a single alert by its identifier.
	 *
	 * @public
	 * @async
	 * @param {Schema.Alert|Schema.AlertIdentifier} alert
	 * @returns {Promise<Schema.Alert>}
	 */
	async retrieveAlert(alert) {
		this.#checkStatus('retrieve alert');

		validate.alert.forQuery(alert);

		return this.#adapter.retrieveAlert(alert);
	}

	/**
	 * Gets a set of alerts, matching query criteria.
	 *
	 * @public
	 * @async
	 * @param {Schema.AlertQuery} query
	 * @returns {Promise<Schema.Alert[]>}
	 */
	async retrieveAlerts(query) {
		this.#checkStatus('retrieve alerts');

		validate.alert.forUser(query);

		let results = await this.#adapter.retrieveAlerts(query);

		if (query.filter && query.filter.alert_type) {
			results = results.filter((result) => result.alert_type === query.filter.alert_type);
		}

		if (query.filter && query.filter.symbol) {
			results = results.filter((result) => result.conditions.some((c) => (c.property.target.type === 'symbol' && c.property.target.identifier ===  query.filter.symbol) || (c.property.type === 'symbol' && c.operator.operand === query.filter.symbol)));
		}

		if (query.filter && query.filter.target && query.filter.target.identifier) {
			results = results.filter((result) => result.conditions.some((c) => c.property.target.identifier === query.filter.target.identifier));
		}

		if (query.filter && query.filter.condition && (typeof(query.filter.condition.operand) === 'string' || typeof(query.filter.condition.operand) === 'number')) {
			results = results.filter((result) => result.conditions.some((c) => c.operator.operand === query.filter.condition.operand.toString()));
		}

		return results;
	}

	/**
	 * Registers four separate callbacks which will be invoked when alerts are created,
	 * deleted, changed, or triggered. Soon after a subscription is first established, all
	 * existing alerts will be sent to the "change" callback.
	 *
	 * @public
	 * @param {Object} query
	 * @param {String} query.user_id
	 * @param {String} query.alert_system
	 * @param {Callbacks.AlertMutatedCallback} changeCallback
	 * @param {Callbacks.AlertDeletedCallback} deleteCallback
	 * @param {Callbacks.AlertCreatedCallback} createCallback
	 * @param {Callbacks.AlertTriggeredCallback} triggerCallback
	 * @returns {Disposable}
	 */
	subscribeAlerts(query, changeCallback, deleteCallback, createCallback, triggerCallback) {
		this.#checkStatus('subscribe alerts');

		validate.alert.forUser(query);

		assert.argumentIsRequired(changeCallback, 'changeCallback', Function);
		assert.argumentIsRequired(deleteCallback, 'deleteCallback', Function);
		assert.argumentIsRequired(createCallback, 'createCallback', Function);
		assert.argumentIsRequired(triggerCallback, 'triggerCallback', Function);

		const userId = query.user_id;
		const alertSystem = query.alert_system;

		if (!this.#alertSubscriptionMap.hasOwnProperty(userId)) {
			this.#alertSubscriptionMap[userId] = {};
		}

		if (!this.#alertSubscriptionMap[userId].hasOwnProperty(alertSystem)) {
			this.#alertSubscriptionMap[userId][alertSystem] = {
				createEvent: new Event(this),
				changeEvent: new Event(this),
				deleteEvent: new Event(this),
				triggerEvent: new Event(this),
				subscribers: 0
			};
		}

		const subscriptionData = this.#alertSubscriptionMap[userId][alertSystem];

		if (subscriptionData.subscribers === 0) {
			subscriptionData.implementationBinding = this.#adapter.subscribeAlerts(query);
		}

		subscriptionData.subscribers = subscriptionData.subscribers + 1;

		const createRegistration = subscriptionData.createEvent.register(createCallback);
		const changeRegistration = subscriptionData.changeEvent.register(changeCallback);
		const deleteRegistration = subscriptionData.deleteEvent.register(deleteCallback);
		const triggerRegistration = subscriptionData.triggerEvent.register(triggerCallback);

		return Disposable.fromAction(() => {
			subscriptionData.subscribers = subscriptionData.subscribers - 1;

			if (subscriptionData.subscribers === 0) {
				subscriptionData.implementationBinding.dispose();
			}

			createRegistration.dispose();
			changeRegistration.dispose();
			deleteRegistration.dispose();
			triggerRegistration.dispose();
		});
	}

	/**
	 * Creates a new alert.
	 *
	 * @public
	 * @async
	 * @param {Schema.Alert} alert
	 * @returns {Promise<Schema.Alert>}
	 */
	async createAlert(alert) {
		this.#checkStatus('create alert');

		validate.alert.forCreate(alert);

		await this.#prepareAlert(alert);

		return this.#adapter.createAlert(alert);
	}

	/**
	 * Validates and prepares a replacement for an existing alert before
	 * deleting it. Then, the replacement is created. The backend assigns a new
	 * identifier to the replacement, use the ```alert_id``` of the returned alert.
	 *
	 * @public
	 * @async
	 * @param {Schema.Alert} alert
	 * @returns {Promise<Schema.Alert>}
	 */
	async editAlert(alert) {
		this.#checkStatus('edit alert');

		validate.alert.forEdit(alert);

		await this.#prepareAlert(alert);

		await this.deleteAlert(alert);

		this.#checkStatus('create alert');

		return this.#adapter.createAlert(alert);
	}

	/**
	 * Deletes an existing alert.
	 *
	 * @public
	 * @async
	 * @param {Schema.Alert} alert
	 * @returns {Promise<Schema.Alert>}
	 */
	async deleteAlert(alert) {
		this.#checkStatus('delete alert');

		validate.alert.forQuery(alert);

		return this.#adapter.deleteAlert({ alert_id: alert.alert_id });
	}

	/**
	 * Sends a request to transition an alert to the ```Active``` state.
	 *
	 * @public
	 * @async
	 * @param {Schema.Alert|Schema.AlertIdentifier} alert
	 * @returns {Promise<Schema.Alert>}
	 */
	async enableAlert(alert) {
		this.#checkStatus('enable alert');

		validate.alert.forQuery(alert);

		const clone = Object.assign({ }, alert);
		clone.alert_state = 'Starting';

		this.#onAlertMutated(clone);

		return this.#adapter.updateAlert({ alert_id: alert.alert_id, alert_state: 'Starting' });
	}

	/**
	 * Sends a request to transition all alerts owned by a user to the ```Active``` state.
	 *
	 * @public
	 * @async
	 * @param {Schema.AlertQuery} query
	 * @returns {Promise<Boolean>}
	 */
	async enableAlerts(query) {
		this.#checkStatus('enable alerts');

		validate.alert.forUser(query);

		await this.#adapter.updateAlertsForUser({ user_id: query.user_id, alert_system: query.alert_system, alert_state: 'Starting' });

		return true;
	}

	/**
	 * Sends a request to transition an alert to the ```Inactive``` state.
	 *
	 * @public
	 * @async
	 * @param {Schema.Alert|Schema.AlertIdentifier} alert
	 * @returns {Promise<Schema.Alert>}
	 */
	async disableAlert(alert) {
		this.#checkStatus('disable alert');

		validate.alert.forQuery(alert);

		const clone = Object.assign({ }, alert);
		clone.alert_state = 'Stopping';

		this.#onAlertMutated(clone);

		return this.#adapter.updateAlert({alert_id: alert.alert_id, alert_state: 'Stopping'});
	}

	/**
	 * Sends a request to transition all alerts owned by a user to the ```Inactive``` state.
	 *
	 * @public
	 * @async
	 * @param {Schema.AlertQuery} query
	 * @returns {Promise<Boolean>}
	 */
	async disableAlerts(query) {
		this.#checkStatus('disable alerts');

		validate.alert.forUser(query);

		await this.#adapter.updateAlertsForUser({user_id: query.user_id, alert_system: query.alert_system, alert_state: 'Stopping'});

		return true;
	}

	/**
	 * Gets a single alert trigger.
	 *
	 * @public
	 * @async
	 * @param {Object} query
	 * @param {String} query.alert_id
	 * @param {Number} query.trigger_date
	 * @returns {Promise<Schema.Trigger|null>}
	 */
	async retrieveTrigger(query) {
		this.#checkStatus('retrieve alert trigger');

		validate.trigger.forLookup(query);

		const response = await this.#adapter.retrieveTrigger(query);

		if (response.length !== 1) {
			return null;
		}

		return response[0];
	}

	/**
	 * Gets a set of alert triggers, matching query criteria.
	 *
	 * @public
	 * @async
	 * @param {Object} query
	 * @param {String} query.user_id
	 * @param {String} query.alert_system
	 * @param {Number=} query.trigger_date
	 * @param {String=} query.trigger_status
	 * @returns {Promise<Schema.Trigger[]>}
	 */
	async retrieveTriggers(query) {
		this.#checkStatus('retrieve alert triggers');

		validate.trigger.forQuery(query);

		return this.#adapter.retrieveTriggers(query);
	}

	/**
	 * Registers three separate callbacks which will be invoked when triggers are created,
	 * deleted, changed. Soon after a subscription is first established, all existing
	 * triggers will be sent to the "change" callback.
	 *
	 * @public
	 * @param {Object} query
	 * @param {String} query.user_id
	 * @param {String} query.alert_system
	 * @param {Callbacks.TriggersMutatedCallback} changeCallback
	 * @param {Callbacks.TriggersDeletedCallback} deleteCallback
	 * @param {Callbacks.TriggersCreatedCallback} createCallback
	 * @returns {Disposable}
	 */
	subscribeTriggers(query, changeCallback, deleteCallback, createCallback) {
		this.#checkStatus('subscribe triggers');

		validate.trigger.forUser(query);

		assert.argumentIsRequired(changeCallback, 'changeCallback', Function);
		assert.argumentIsRequired(deleteCallback, 'deleteCallback', Function);
		assert.argumentIsRequired(createCallback, 'createCallback', Function);

		const userId = query.user_id;
		const alertSystem = query.alert_system;

		if (!this.#triggerSubscriptionMap.hasOwnProperty(userId)) {
			this.#triggerSubscriptionMap[userId] = {};
		}

		if (!this.#triggerSubscriptionMap[userId].hasOwnProperty(alertSystem)) {
			this.#triggerSubscriptionMap[userId][alertSystem] = {
				createEvent: new Event(this),
				changeEvent: new Event(this),
				deleteEvent: new Event(this),
				subscribers: 0
			};
		}

		const subscriptionData = this.#triggerSubscriptionMap[userId][alertSystem];

		if (subscriptionData.subscribers === 0) {
			subscriptionData.implementationBinding = this.#adapter.subscribeTriggers(query);
		}

		subscriptionData.subscribers = subscriptionData.subscribers + 1;

		const createRegistration = subscriptionData.createEvent.register(createCallback);
		const changeRegistration = subscriptionData.changeEvent.register(changeCallback);
		const deleteRegistration = subscriptionData.deleteEvent.register(deleteCallback);

		return Disposable.fromAction(() => {
			subscriptionData.subscribers = subscriptionData.subscribers - 1;

			if (subscriptionData.subscribers === 0) {
				subscriptionData.implementationBinding.dispose();
			}

			createRegistration.dispose();
			changeRegistration.dispose();
			deleteRegistration.dispose();
		});
	}

	/**
	 * Updates the status (i.e. read/unread) for a single alert trigger.
	 *
	 * @public
	 * @async
	 * @param {Object} query
	 * @param {String} query.alert_id
	 * @param {String} query.trigger_date
	 * @param {String=} query.trigger_status
	 * @returns {Promise<Schema.Trigger>}
	 */
	async updateTrigger(query) {
		this.#checkStatus('updates alert trigger');

		validate.trigger.forUpdate(query);

		return this.#adapter.updateTrigger(query);
	}

	/**
	 * Updates the status (i.e. read/unread) for all alert triggers which match
	 * the query criteria.
	 *
	 * @public
	 * @async
	 * @param {Object} query
	 * @param {String} query.user_id
	 * @param {String} query.alert_system
	 * @param {String=} query.trigger_status
	 * @returns {Promise<Schema.Trigger[]>}
	 */
	async updateTriggers(query) {
		this.#checkStatus('updates alert triggers');

		validate.trigger.forBatch(query);

		return this.#adapter.updateTriggers(query);
	}

	/**
	 * Gets all templates owned by the current user.
	 *
	 * @public
	 * @async
	 * @param {Schema.TemplateQuery} query
	 * @returns {Promise<Schema.Template[]>}
	 */
	async retrieveTemplates(query) {
		this.#checkStatus('get templates');

		validate.template.forUser(query);

		return this.#adapter.retrieveTemplates(query);
	}

	/**
	 * Registers three separate callbacks which will be invoked when templates are created,
	 * deleted, or changed. Soon after a subscription is first established, all existing
	 * templates will be sent to the "change" callback.
	 *
	 * @public
	 * @param {Object} query
	 * @param {String} query.user_id
	 * @param {String} query.alert_system
	 * @param {Callbacks.TemplateMutatedCallback} changeCallback
	 * @param {Callbacks.TemplateDeletedCallback} deleteCallback
	 * @param {Callbacks.TemplateCreatedCallback} createCallback
	 * @returns {Disposable}
	 */
	subscribeTemplates(query, changeCallback, deleteCallback, createCallback) {
		this.#checkStatus('subscribe templates');

		validate.template.forUser(query);

		assert.argumentIsRequired(changeCallback, 'changeCallback', Function);
		assert.argumentIsRequired(deleteCallback, 'deleteCallback', Function);
		assert.argumentIsRequired(createCallback, 'createCallback', Function);

		const userId = query.user_id;
		const alertSystem = query.alert_system;

		if (!this.#templateSubscriptionMap.hasOwnProperty(userId)) {
			this.#templateSubscriptionMap[userId] = {};
		}

		if (!this.#templateSubscriptionMap[userId].hasOwnProperty(alertSystem)) {
			this.#templateSubscriptionMap[userId][alertSystem] = {
				createEvent: new Event(this),
				changeEvent: new Event(this),
				deleteEvent: new Event(this),
				subscribers: 0
			};
		}

		const subscriptionData = this.#templateSubscriptionMap[userId][alertSystem];

		if (subscriptionData.subscribers === 0) {
			subscriptionData.implementationBinding = this.#adapter.subscribeTemplates(query);
		}

		subscriptionData.subscribers = subscriptionData.subscribers + 1;

		const createRegistration = subscriptionData.createEvent.register(createCallback);
		const changeRegistration = subscriptionData.changeEvent.register(changeCallback);
		const deleteRegistration = subscriptionData.deleteEvent.register(deleteCallback);

		return Disposable.fromAction(() => {
			subscriptionData.subscribers = subscriptionData.subscribers - 1;

			if (subscriptionData.subscribers === 0) {
				subscriptionData.implementationBinding.dispose();
			}

			createRegistration.dispose();
			changeRegistration.dispose();
			deleteRegistration.dispose();
		});
	}

	/**
	 * Creates a new template.
	 *
	 * @public
	 * @async
	 * @param {Schema.Template} template
	 * @returns {Promise<Schema.Template>}
	 */
	async createTemplate(template) {
		this.#checkStatus('create template');

		validate.template.forCreate(template);

		return this.#adapter.createTemplate(template);
	}

	/**
	 * Update an existing template.
	 *
	 * @public
	 * @async
	 * @param {Schema.Template} template
	 * @returns {Promise<Schema.Template>}
	 */
	async updateTemplate(template) {
		this.#checkStatus('update template');

		validate.template.forUpdate(template);

		return this.#adapter.updateTemplate(template);
	}

	/**
	 * Updates the sort_order property for one (or more) templates.
	 *
	 * @public
	 * @async
	 * @param {TemplateSortOrderDefinition[]} templates
	 * @returns {Promise<Schema.Template[]>}
	 */
	async updateTemplateOrder(templates) {
		this.#checkStatus('update template order');

		return this.#adapter.updateTemplateOrder({ templates });
	}

	/**
	 * Deletes an existing template.
	 *
	 * @public
	 * @async
	 * @param {Schema.Template} template
	 * @returns {Promise<Schema.Template>}
	 */
	async deleteTemplate(template) {
		this.#checkStatus('delete template');

		validate.template.forQuery(template);

		return this.#adapter.deleteTemplate({ template_id: template.template_id });
	}

	/**
	 * When constructing alert conditions, we often refer to a stock by
	 * its symbol. This function will validate the symbol before you
	 * attempt to assign it to the ```identifier``` property of a
	 * ```Target``` object. In some cases, an alternate (alias) symbol
	 * will be returned. If the symbol returned is different, you must
	 * use the alternate symbol.
	 *
	 * @public
	 * @async
	 * @param {String} symbol - The value intended to be assigned to the `property.target.identifier` attribute of a condition.
	 * @param {String=} alertSystem - The value intended to be assigned to the `alert.alert_system` attribute of an alert (some symbols are considered invalid given the user's domain).
	 * @returns {Promise<String>}
	 */
	async checkSymbol(symbol, alertSystem) {
		this.#checkStatus('check symbol');

		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsOptional(alertSystem, 'alertSystem', String);

		const result = await AlertManager.#lookupInstrument(symbol, alertSystem || null);

		validate.instrument.forCreate(symbol, result.instrument);

		return result.instrument.symbol;
	}

	/**
	 * Retrieves the entire list of targets which are available to the
	 * system.
	 *
	 * @public
	 * @async
	 * @returns {Promise<Schema.Target[]>}
	 */
	async getTargets() {
		this.#checkStatus('get targets');

		return this.#adapter.getTargets();
	}

	/**
	 * Retrieves the entire list of properties which are available to the
	 * system.
	 *
	 * @public
	 * @async
	 * @returns {Promise<Schema.Property[]>}
	 */
	async getProperties() {
		this.#checkStatus('get properties');

		return this.#adapter.getProperties();
	}

	/**
	 * Retrieves the entire list of operators which are available to the
	 * system.
	 *
	 * @public
	 * @async
	 * @returns {Promise<Schema.Operator[]>}
	 */
	async getOperators() {
		this.#checkStatus('get operators');

		return this.#adapter.getOperators();
	}

	/**
	 * Retrieves the modifiers available to the system.
	 *
	 * @public
	 * @async
	 * @returns {Promise<Object[]>}
	 */
	async getModifiers() {
		this.#checkStatus('get modifiers');

		return this.#adapter.getModifiers();
	}

	/**
	 * Retrieves the entire list of strategies that can be used to notify
	 * users when an alert is triggered.
	 *
	 * @public
	 * @async
	 * @returns {Promise<Schema.PublisherType[]>}
	 */
	async getPublisherTypes() {
		this.#checkStatus('get publisher types');

		return this.#adapter.getPublisherTypes();
	}

	/**
	 * Retrieves the notification preferences for a user.
	 *
	 * @public
	 * @async
	 * @param {Object} query
	 * @param {String} query.user_id
	 * @param {String} query.alert_system
	 * @returns {Promise<Schema.PublisherTypeDefault[]>}
	 */
	async getPublisherTypeDefaults(query) {
		this.#checkStatus('get publisher type defaults');

		validate.publisherTypeDefault.forUser(query);

		return this.#adapter.getPublisherTypeDefaults(query);
	}

	/**
	 * Saves a user's notification preferences for a single notification strategy (e.g. email
	 * or text message).
	 *
	 * @public
	 * @async
	 * @param {Schema.PublisherTypeDefault} publisherTypeDefault
	 * @returns {Promise<Schema.PublisherTypeDefault[]>}
	 */
	async assignPublisherTypeDefault(publisherTypeDefault) {
		this.#checkStatus('assign publisher type default');

		validate.publisherTypeDefault.forCreate(publisherTypeDefault);

		return this.#adapter.assignPublisherTypeDefault(publisherTypeDefault);
	}

	/**
	 * Removes a user's notification preferences for a single notification strategy (e.g. email
	 * or text message).
	 *
	 * @public
	 * @async
	 * @param {Schema.PublisherTypeDefault} publisherTypeDefault
	 * @returns {Promise<Schema.PublisherTypeDefault[]>}
	 */
	async deletePublisherTypeDefault(publisherTypeDefault) {
		this.#checkStatus('clear publisher type default');

		validate.publisherTypeDefault.forClear(publisherTypeDefault);

		const payload = { };

		payload.user_id = publisherTypeDefault.user_id;
		payload.alert_system = publisherTypeDefault.alert_system;
		payload.publisher_type_id = publisherTypeDefault.publisher_type_id;

		return this.#adapter.deletePublisherTypeDefault(payload);
	}

	/**
	 * Retrieves a user's market data configuration.
	 *
	 * @public
	 * @async
	 * @param {{user_id: String, alert_system: String}} query
	 * @returns {Promise<Object>}
	 */
	async getMarketDataConfiguration(query) {
		this.#checkStatus('get market data configuration');

		return this.#adapter.getMarketDataConfiguration(query);
	}

	/**
	 * Updates a user's market data configuration.
	 *
	 * @public
	 * @async
	 * @param {{user_id: String, alert_system: String, market_data_id: (String|null)}} marketDataConfiguration
	 * @returns {Promise<Object>}
	 */
	async assignMarketDataConfiguration(marketDataConfiguration) {
		this.#checkStatus('assign market data configuration');

		return this.#adapter.assignMarketDataConfiguration(marketDataConfiguration);
	}

	/**
	 * Returns the version number of the remote service you are connected to.
	 *
	 * @public
	 * @async
	 * @returns {Promise<{semver: String}>}
	 */
	async getServerVersion() {
		this.#checkStatus('get server version');

		return this.#adapter.getServerVersion();
	}

	/**
	 * Returns the current user (according to the JWT which is embedded
	 * in the request).
	 *
	 * @public
	 * @async
	 * @returns {Promise<Schema.UserIdentifier>}
	 */
	async getUser() {
		this.#checkStatus('get authenticated user');

		return this.#adapter.getUser();
	}

	/**
	 * Creates an alert object from template and symbol identifier.
	 *
	 * @public
	 * @static
	 * @param {Schema.Template} template
	 * @param {String} symbol
	 * @param {Schema.Alert=} alert
	 * @returns {Schema.Alert}
	 */
	static createAlertFromTemplate(template, symbol, alert) {
		const newAlert = { };

		if (is.object(alert)) {
			const properties = [ 'alert_type', 'alert_behavior', 'user_notes' ];

			properties.forEach((property) => {
				if (alert.hasOwnProperty(property)) {
					newAlert[property] = object.clone(alert[property]);
				}
			});
		}

		if (template.user_id) {
			newAlert.user_id = template.user_id;
		}

		if (template.alert_system) {
			newAlert.alert_system = template.alert_system;
		}

		if (template.template_id) {
			newAlert.template_id = template.template_id;
		}

		newAlert.conditions = template.conditions.map((c) => {
			const condition = object.clone(c);

			const property = condition.property;

			property.target = { };
			property.target.identifier = symbol;

			return condition;
		});

		return newAlert;
	}

	/**
	 * Given an array of property objects, returns the properties which are valid for
	 * use with a given symbol.
	 *
	 * @public
	 * @static
	 * @async
	 * @ignore
	 * @param {Array<Object>} properties
	 * @param {String} symbol
	 * @param {Number=} target
	 * @param {String=} alertSystem
	 * @returns {Promise<Array<Object>>}
	 */
	static async filterPropertiesForSymbol(properties, symbol, target, alertSystem) {
		assert.argumentIsArray(properties, properties);
		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsOptional(target, 'target', Number);
		assert.argumentIsOptional(alertSystem, 'alertSystem', String);

		const { instrument } = await AlertManager.#lookupInstrument(symbol, alertSystem || null);

		return properties.filter((property) => {
			let valid = instrument !== null;

			if (valid && instrument.symbolType === 12) {
				valid = property.property_id > 0 && property.property_id < 9;
			}

			if (valid && instrument.symbolType === 34) {
				valid = false;
			}

			if (valid && (property.property_id === 238 || property.property_id === 239)) {
				valid = instrument.hasOptions && (instrument.symbolType === 1 || instrument.symbolType === 7 || instrument.symbolType === 9);
			}

			if (valid && is.number(target)) {
				valid = property.target.target_id === target;
			}

			return valid;
		});
	}

	static getPropertiesForTarget(properties, target) {
		return properties.filter((property) => property.target.target_id === target.target_id);
	}

	static getOperatorsForProperty(operators, property) {
		const operatorMap = AlertManager.getOperatorMap(operators);

		return property.valid_operators.map((operatorId) => operatorMap[operatorId]);
	}

	static getPropertyTree(properties, short) {
		let descriptionSelector;

		if (is.boolean(short) && short) {
			descriptionSelector = p => p.descriptionShort;
		} else {
			descriptionSelector = p => p.description;
		}

		const root = properties.reduce((tree, property) => {
			const descriptionPath = (property.category || [ ]).concat(descriptionSelector(property) || [ ]);
			const descriptionPathLast = descriptionPath.length - 1;

			let node = tree;

			descriptionPath.forEach((description, i) => {
				node.items = node.items || [ ];

				let child = node.items.find((candidate) => candidate.description === description);

				if (!child) {
					let sortOrder;

					if (i === descriptionPathLast && typeof(property.sortOrder) === 'number') {
						sortOrder = property.sortOrder;
					} else {
						sortOrder = property.sortOrder;
					}

					child = {
						description: description,
						sortOrder: sortOrder
					};

					node.items.push(child);
				}

				node = child;
			});

			node.item = property;

			return tree;
		}, { });

		const sortTree = (node) => {
			if (!Array.isArray(node.items)) {
				return;
			}

			node.items.sort((a, b) => {
				let returnVal = a.sortOrder - b.sortOrder;

				if (returnVal === 0) {
					returnVal = a.description.localeCompare(b.description);
				}

				return returnVal;
			});

			node.items.forEach((child) => {
				sortTree(child);
			});
		};

		sortTree(root);

		return root.items;
	}

	static getPropertyMap(properties) {
		return array.indexBy(properties, (property) => property.property_id);
	}

	static getOperatorMap(operators) {
		return array.indexBy(operators, (operator) => operator.operator_id);
	}

	/**
	 * Given an array of template objects, returns the templates which are valid for
	 * use with a given symbol.
	 *
	 * @public
	 * @static
	 * @async
	 * @ignore
	 * @param {Array<Object>} templates
	 * @param {String} symbol
	 * @param {String=} alertSystem
	 * @returns {Promise<Array<Object>>}
	 */
	static async filterTemplatesForSymbol(templates, symbol, alertSystem) {
		assert.argumentIsArray(templates, templates);
		assert.argumentIsRequired(symbol, 'symbol', String);
		assert.argumentIsOptional(alertSystem, 'alertSystem', String);

		const { instrument } = await AlertManager.#lookupInstrument(symbol, alertSystem || null);

		return templates.filter((template) => {
			let valid = instrument !== null;

			const properties = template.conditions.map((condition) => {
				return condition.property.property_id;
			});

			if (valid && instrument.symbolType === 12) {
				valid = properties.every((p) => p > 0 && p < 9);
			}

			if (valid && instrument.symbolType === 34) {
				valid = false;
			}

			if (valid && properties.some(p => p === 238 || p === 239)) {
				valid = instrument.hasOptions && (instrument.symbolType === 1 || instrument.symbolType === 7 || instrument.symbolType === 9);
			}

			return valid;
		});
	}

	/**
	 * Returns the version of the SDK.
	 *
	 * @public
	 * @static
	 * @returns {String}
	 */
	static get version() {
		return version;
	}

	/**
	 * Creates and starts a new {@link AlertManager} for use in the private staging environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {AdapterBase} adapterClazz
	 * @returns {Promise<AlertManager>}
	 */
	static async forStaging(jwtProvider, adapterClazz) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsRequired(adapterClazz, 'adapter', Function);

		return AlertManager.#start(new AlertManager(Configuration.stagingHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);

	}

	/**
	 * Creates and starts a new {@link AlertManager} for use in the private production environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {AdapterBase} adapterClazz
	 * @returns {Promise<AlertManager>}
	 */
	static async forProduction(jwtProvider, adapterClazz) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsRequired(adapterClazz, 'adapter', Function);

		return AlertManager.#start(new AlertManager(Configuration.productionHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link AlertManager} for use in the private admin environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {AdapterBase} adapterClazz
	 * @returns {Promise<AlertManager>}
	 */
	static async forAdmin(jwtProvider, adapterClazz) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsRequired(adapterClazz, 'adapter', Function);

		return AlertManager.#start(new AlertManager(Configuration.adminHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);
	}

	/**
	 * Creates and starts a new {@link AlertManager} for use in the private demo environment.
	 *
	 * @public
	 * @static
	 * @async
	 * @param {JwtProvider} jwtProvider
	 * @param {AdapterBase} adapterClazz
	 * @returns {Promise<AlertManager>}
	 */
	static async forDemo(jwtProvider, adapterClazz) {
		assert.argumentIsRequired(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');
		assert.argumentIsRequired(adapterClazz, 'adapter', Function);

		return AlertManager.#start(new AlertManager(Configuration.demoHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);
	}

	_onDispose() {
		this.#connectingAdapter?.dispose();

		if (this.#adapter) {
			this.#adapter.dispose();
			this.#adapter = null;
		}

		this.#alertSubscriptionMap = null;
		this.#triggerSubscriptionMap = null;
		this.#templateSubscriptionMap = null;

		this.#connectionChangedEvent = null;
	}

	async #prepareAlert(alert) {
		const [ properties, operators ] = await Promise.all([
			this.getProperties(),
			this.getOperators()
		]);

		const propertyMap = alert.conditions.reduce((map, c) => {
			const property = properties.find((p) => p.property_id === c.property.property_id);

			map[property.property_id] = property;

			return map;
		}, { });

		const operatorMap = alert.conditions.reduce((map, c) => {
			const operator = operators.find((o) => o.operator_id === c.operator.operator_id);

			map[operator.operator_id] = operator;

			return map;
		}, { });

		const instrumentMap = alert.conditions.reduce((map, c) => {
			const property = propertyMap[c.property.property_id];

			if (property.target.type === 'symbol') {
				const symbol = c.property.target.identifier;

				if (!map.hasOwnProperty(symbol)) {
					map[symbol] = AlertManager.#lookupInstrument(symbol, alert.alert_system);
				}
			}

			return map;
		}, { });

		await Promise.all(alert.conditions.map(async (c, i) => {
			const property = propertyMap[c.property.property_id];
			const operator = operatorMap[c.operator.operator_id];

			if (property.target.type !== 'symbol') {
				return;
			}

			const symbol = c.property.target.identifier;

			const { instrument } = await instrumentMap[symbol];

			validate.instrument.forCreate(symbol, instrument, property);

			if (property.format === 'price' && operator.operand_type === 'number' && operator.operand_literal) {
				let operandToParse = c.operator.operand;

				if (is.string(operandToParse) && operandToParse.match(/^(-?)([0-9,]+)$/) !== null) {
					operandToParse = operandToParse + '.0';
				}

				const unitcode = convertBaseCodeToUnitCode(instrument.unitcode);
				const price = valueParser(operandToParse, unitcode, ',');

				if (!is.number(price)) {
					throw new Error('Condition [' + i + '] is invalid. The price cannot be parsed.');
				}

				c.operator.operand_display = c.operator.operand;
				c.operator.operand_format = formatPrice(price, unitcode, '-', false, ',');
				c.operator.operand = price;
			}
		}));
	}

	#checkDispose(operation) {
		if (this.disposed) {
			throw new Error(`Unable to perform ${operation}, the alert manager has been disposed`);
		}
	}

	#checkStatus(operation) {
		this.#checkDispose(operation);

		if (this.#adapter === null) {
			throw new Error(`Unable to perform ${operation}, the alert manager has not connected to the server`);
		}
	}

	#onAlertCreated(alert) {
		if (!alert) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#alertSubscriptionMap, alert);

		if (data) {
			try {
				data.createEvent.fire(AlertManager.#cloneAlert(alert));
			} catch (e) {
				console.error('An error was thrown by a subscriber of the alert creation event.', e);
			}
		}
	}

	#onAlertMutated(alert) {
		if (!alert) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#alertSubscriptionMap, AlertManager.#cloneAlert(alert));

		if (data) {
			try {
				data.changeEvent.fire(alert);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the alert mutation event.', e);
			}
		}
	}

	#onAlertDeleted(alert) {
		if (!alert) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#alertSubscriptionMap, AlertManager.#cloneAlert(alert));

		if (data) {
			try {
				data.deleteEvent.fire(alert);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the alert deletion event.', e);
			}
		}
	}

	#onAlertTriggered(alert) {
		if (!alert) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#alertSubscriptionMap, AlertManager.#cloneAlert(alert));

		if (data) {
			try {
				data.triggerEvent.fire(alert);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the alert trigger event.', e);
			}
		}
	}

	#onTemplateCreated(template) {
		if (!template) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#templateSubscriptionMap, template);

		if (data) {
			try {
				data.createEvent.fire(template);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the template creation event.', e);
			}
		}
	}

	#onTemplateMutated(template) {
		if (!template) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#templateSubscriptionMap, template);

		if (data) {
			try {
				data.changeEvent.fire(template);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the template mutation event.', e);
			}
		}
	}

	#onTemplateDeleted(template) {
		if (!template) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#templateSubscriptionMap, template);

		if (data) {
			try {
				data.deleteEvent.fire(template);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the template deletion event.', e);
			}
		}
	}

	#onTriggersCreated(triggers) {
		if (!triggers || triggers.length === 0) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#triggerSubscriptionMap, triggers[0]);

		if (data) {
			try {
				data.createEvent.fire(triggers);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the triggers creation event.', e);
			}
		}
	}

	#onTriggersMutated(triggers) {
		if (!triggers || triggers.length === 0) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#triggerSubscriptionMap, triggers[0]);

		if (data) {
			try {
				data.changeEvent.fire(triggers);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the triggers mutation event.', e);
			}
		}
	}

	#onTriggersDeleted(triggers) {
		if (!triggers || triggers.length === 0) {
			return;
		}

		const data = AlertManager.#getMutationEvents(this.#triggerSubscriptionMap, triggers[0]);

		if (data) {
			try {
				data.deleteEvent.fire(triggers);
			} catch (e) {
				console.error('An error was thrown by a subscriber of the triggers deletion event.', e);
			}
		}
	}

	#onConnectionStatusChanged(status) {
		if (this.disposed) {
			return;
		}

		try {
			this.#connectionChangedEvent.fire(status);
		} catch (e) {
			console.error('An error was thrown by a subscriber of the connection status changed event.', e);
		}
	}

	static async #start(gateway, jwtProvider) {
		await gateway.connect(jwtProvider);

		return gateway;
	}

	static #getMutationEvents(map, alert) {
		let returnRef = null;

		const userId = alert.user_id;
		const alertSystem = alert.alert_system;

		if (map.hasOwnProperty(userId)) {
			const systemMap = map[userId];

			if (systemMap.hasOwnProperty(alertSystem)) {
				returnRef = systemMap[alertSystem];
			}
		}

		return returnRef;
	}

	static #cloneAlert(alert) {
		return alert;
	}

	static #buildInstrumentLookupEndpoint(host) {
		return EndpointBuilder.for('lookup-instrument', 'lookup instrument')
			.withVerb(VerbType.GET)
			.withProtocol(ProtocolType.HTTPS)
			.withHost(host)
			.withPort(DEFAULT_SECURE_PORT)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('instruments', 'instruments')
					.withVariableParameter('symbol', 'symbol', 'symbol');
			})
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;
	}

	static async #lookupInstrument(symbol, alertSystem) {
		let host;

		if (is.string(alertSystem) && (alertSystem === 'webstation.barchart.com' || alertSystem === 'webstation')) {
			host = 'instruments-cmdtyview.aws.barchart.com';
		} else {
			host = 'instruments-prod.aws.barchart.com';
		}

		if (!AlertManager.#instrumentLookupEndpoints.has(host)) {
			AlertManager.#instrumentLookupEndpoints.set(host, AlertManager.#buildInstrumentLookupEndpoint(host));
		}

		const endpoint = AlertManager.#instrumentLookupEndpoints.get(host);
		const cache = AlertManager.#instrumentLookupCache;

		let lookup = cache.get(symbol);

		if (lookup === null) {
			lookup = Gateway.invoke(endpoint, { symbol });
			cache.set(symbol, lookup);
		}

		try {
			return await lookup;
		} catch (error) {
			if (cache.get(symbol) === lookup) {
				cache.delete(symbol);
			}

			throw error;
		}
	}

	toString() {
		return '[AlertManager]';
	}
}
