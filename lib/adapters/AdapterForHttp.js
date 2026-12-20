import * as array from '@barchart/common-js/lang/array.js';
import * as assert from '@barchart/common-js/lang/assert.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import * as object from '@barchart/common-js/lang/object.js';

import EndpointBuilder from '@barchart/common-js/api/http/builders/EndpointBuilder.js';
import ErrorInterceptor from '@barchart/common-js/api/http/interceptors/ErrorInterceptor.js';
import FailureReason from '@barchart/common-js/api/failures/FailureReason.js';
import FailureType from '@barchart/common-js/api/failures/FailureType.js';
import Gateway from '@barchart/common-js/api/http/Gateway.js';
import ProtocolType from '@barchart/common-js/api/http/definitions/ProtocolType.js';
import RequestInterceptor from '@barchart/common-js/api/http/interceptors/RequestInterceptor.js';
import ResponseInterceptor from '@barchart/common-js/api/http/interceptors/ResponseInterceptor.js';
import Scheduler from '@barchart/common-js/timing/Scheduler.js';
import VerbType from '@barchart/common-js/api/http/definitions/VerbType.js';

import AdapterBase from './AdapterBase.js';
import JwtProvider from '../security/JwtProvider.js';

/**
 * A backend communication strategy implemented with purely with HTTP requests
 * (using the [Axios](https://github.com/axios/axios) library). Short polling
 * is used for data feeds.
 *
 * @public
 * @exported
 * @extends {AdapterBase}
 */
export default class AdapterForHttp extends AdapterBase {
	#jwtProvider;

	#createAlertEndpoint;
	#retrieveAlertEndpoint;
	#retrieveAlertsEndpoint;
	#updateAlertEndpoint;
	#updateAlertsForUserEndpoint;
	#deleteAlertEndpoint;
	#retrieveTriggerEndpoint;
	#retrieveTriggersEndpoint;
	#updateTriggerEndpoint;
	#updateTriggersEndpoint;
	#createTemplateEndpoint;
	#retrieveTemplatesEndpoint;
	#updateTemplateEndpoint;
	#updateTemplateOrderEndpoint;
	#deleteTemplateEndpoint;
	#retrieveTargetsEndpoint;
	#retrievePropertiesEndpoint;
	#retrieveOperatorsEndpoint;
	#retrieveModifiersEndpoint;
	#retrievePublisherTypesEndpoint;
	#retrievePublisherTypeDefaultsEndpoint;
	#assignPublisherTypeDefaultEndpoint;
	#deletePublisherTypeDefaultEndpoint;
	#retrieveMarketDataConfigurationEndpoint;
	#assignMarketDataConfigurationEndpoint;
	#retrieveUserEndpoint;
	#retrieveVersionEndpoint;

	#scheduler;

	#alertSubscriberMap;
	#triggerSubscriberMap;
	#templateSubscriberMap;

	constructor(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged) {
		super(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged);

		assert.argumentIsOptional(host, 'host', String);
		assert.argumentIsOptional(port, 'port', Number);
		assert.argumentIsOptional(secure, 'secure', Boolean);

		this.#jwtProvider = null;

		const requestInterceptor = this.#getRequestInterceptorForJwt();

		let protocolType;

		if (secure) {
			protocolType = ProtocolType.HTTPS;
		} else {
			protocolType = ProtocolType.HTTP;
		}

		this.#createAlertEndpoint = EndpointBuilder.for('create-alert', 'Create alert')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alerts', 'alerts');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveAlertEndpoint = EndpointBuilder.for('query', 'Query')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alerts', 'alerts')
					.withVariableParameter('alert_id', 'alert_id', 'alert_id');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveAlertsEndpoint = EndpointBuilder.for('query', 'Query')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alerts', 'alerts')
					.withLiteralParameter('users', 'users')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#updateAlertEndpoint = EndpointBuilder.for('update-alert', 'Update alert')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alerts', 'alerts')
					.withVariableParameter('alert_id', 'alert_id', 'alert_id');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#updateAlertsForUserEndpoint = EndpointBuilder.for('update-alert', 'Update alert')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alerts', 'alerts')
					.withLiteralParameter('users', 'users')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#deleteAlertEndpoint = EndpointBuilder.for('delete-alert', 'Delete alert')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alerts', 'alerts')
					.withVariableParameter('alert_id', 'alert_id', 'alert_id');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveTriggerEndpoint = EndpointBuilder.for('retrieve-alert-trigger', 'Retrieve alert trigger')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('triggers', 'triggers')
					.withVariableParameter('alert_id', 'alert_id', 'alert_id')
					.withVariableParameter('trigger_date', 'trigger_date', 'trigger_date');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveTriggersEndpoint = EndpointBuilder.for('retrieve-alert-triggers', 'Retrieve alert triggers')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('triggers', 'triggers')
					.withLiteralParameter('users', 'users')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withQueryBuilder((pb) => {
				pb.withVariableParameter('trigger_date', 'trigger_date', 'trigger_date', true)
					.withVariableParameter('trigger_status', 'trigger_status', 'trigger_status', true);
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#updateTriggerEndpoint = EndpointBuilder.for('update-trigger', 'Update trigger')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('triggers', 'triggers')
					.withVariableParameter('alert_id', 'alert_id', 'alert_id')
					.withVariableParameter('trigger_date', 'trigger_date', 'trigger_date');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#updateTriggersEndpoint = EndpointBuilder.for('update-triggers', 'Update triggers')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('triggers', 'triggers')
					.withLiteralParameter('users', 'users')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#createTemplateEndpoint = EndpointBuilder.for('create-template', 'Create template')
			.withVerb(VerbType.POST)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('templates', 'templates');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveTemplatesEndpoint = EndpointBuilder.for('retrieve-templates', 'Retrieve templates')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('templates', 'templates')
					.withLiteralParameter('users', 'users')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#updateTemplateEndpoint = EndpointBuilder.for('update-template', 'Update template')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('templates', 'templates')
					.withVariableParameter('template_id', 'template_id', 'template_id');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#updateTemplateOrderEndpoint = EndpointBuilder.for('update-template-order', 'Update template ordering')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('templates', 'templates')
					.withLiteralParameter('batch', 'batch')
					.withLiteralParameter('sorting', 'sorting');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#deleteTemplateEndpoint = EndpointBuilder.for('delete-template', 'Delete template')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('templates', 'templates')
					.withVariableParameter('template_id', 'template_id', 'template_id');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveTargetsEndpoint = EndpointBuilder.for('retrieve-targets', 'Retrieve targets')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('targets', 'targets');
			})
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrievePropertiesEndpoint = EndpointBuilder.for('retrieve-properties', 'Retrieve properties')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('targets', 'targets')
					.withLiteralParameter('properties', 'properties');
			})
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveOperatorsEndpoint = EndpointBuilder.for('retrieve-operators', 'Retrieve operators')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('operators', 'operators');
			})
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveModifiersEndpoint = EndpointBuilder.for('retrieve-modifiers', 'Retrieve modifiers')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('modifiers', 'modifiers');
			})
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrievePublisherTypesEndpoint = EndpointBuilder.for('retrieve-publisher-types', 'Retrieve publisher types')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('publishers', 'publishers');
			})
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrievePublisherTypeDefaultsEndpoint = EndpointBuilder.for('retrieve-publisher-type-defaults', 'Retrieve publisher type defaults')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('publishers', 'publishers')
					.withLiteralParameter('default', 'default')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#assignPublisherTypeDefaultEndpoint = EndpointBuilder.for('assign-publisher-type-default', 'Assign default publisher type')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('publishers', 'publishers')
					.withLiteralParameter('default', 'default')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id')
					.withVariableParameter('publisher_type_id', 'publisher_type_id', 'publisher_type_id');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#deletePublisherTypeDefaultEndpoint = EndpointBuilder.for('delete-publisher-type-default', 'Clear default publisher type')
			.withVerb(VerbType.DELETE)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('publishers', 'publishers')
					.withLiteralParameter('default', 'default')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id')
					.withVariableParameter('publisher_type_id', 'publisher_type_id', 'publisher_type_id');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveMarketDataConfigurationEndpoint = EndpointBuilder.for('get-market-data-configuration', 'Get market data configuration')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('market', 'market')
					.withLiteralParameter('configuration', 'configuration')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#assignMarketDataConfigurationEndpoint = EndpointBuilder.for('assign-market-data-configuration', 'Assign market data configuration')
			.withVerb(VerbType.PUT)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('alert', 'alert')
					.withLiteralParameter('market', 'market')
					.withLiteralParameter('configuration', 'configuration')
					.withVariableParameter('alert_system', 'alert_system', 'alert_system')
					.withVariableParameter('user_id', 'user_id', 'user_id');
			})
			.withBody()
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveUserEndpoint = EndpointBuilder.for('get-user', 'Get user')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('user', 'user');
			})
			.withRequestInterceptor(requestInterceptor)
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#retrieveVersionEndpoint = EndpointBuilder.for('get-version', 'Get version')
			.withVerb(VerbType.GET)
			.withProtocol(protocolType)
			.withHost(host)
			.withPort(port)
			.withPathBuilder((pb) => {
				pb.withLiteralParameter('server', 'server')
					.withLiteralParameter('version', 'version');
			})
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.withErrorInterceptor(ErrorInterceptor.GENERAL)
			.endpoint;

		this.#scheduler = new Scheduler();

		this.#alertSubscriberMap = {};
		this.#triggerSubscriberMap = {};
		this.#templateSubscriberMap = {};
	}

	async connect(jwtProvider) {
		assert.argumentIsOptional(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');

		this.#jwtProvider = jwtProvider;

		try {
			await this.getServerVersion();
		} catch (e) {
			throw new Error(`Unable to connect to server using HTTP adapter [ ${this.host} ] [ ${this.port} ] [ ${this.secure} ]`);
		}

		this._onConnectionStatusChanged('connected');

		return this;
	}

	async createAlert(alert) {
		return Gateway.invoke(this.#createAlertEndpoint, alert);
	}

	async retrieveAlert(alert) {
		return Gateway.invoke(this.#retrieveAlertEndpoint, alert);
	}

	async retrieveAlerts(query) {
		const subscriber = getSubscriber(this.#alertSubscriberMap, query);
		const alerts = await Gateway.invoke(this.#retrieveAlertsEndpoint, query);

		if (subscriber && !subscriber.disposed) {
			subscriber.processAlerts(alerts.map(a => object.clone(a)));
		}

		return alerts;
	}

	async updateAlert(alert) {
		const subscribers = getSubscribers(this.#alertSubscriberMap);

		// 2025/12/30, BRI. The AlertManager triggers an immediate alert mutation (so that
		// the UI appears to be responsive). As a result, the internal state of the subscriber
		// must be updated (otherwise subsequent mutation may not be triggered). For example, this
		// happens when an expired alert is started (and state goes from expired > starting > expired).

		subscribers.forEach((subscriber) => {
			subscriber.synchronizeState(alert.alert_id, alert.alert_state);
		});

		return Gateway.invoke(this.#updateAlertEndpoint, alert);
	}

	async updateAlertsForUser(query) {
		return Gateway.invoke(this.#updateAlertsForUserEndpoint, query);
	}

	async deleteAlert(alert) {
		return Gateway.invoke(this.#deleteAlertEndpoint, alert);
	}

	subscribeAlerts(query) {
		if (getSubscriber(this.#alertSubscriberMap, query) !== null) {
			throw new Error('An alert subscriber already exists');
		}

		const subscriber = new AlertSubscriber(this, query, this.#schedulePoll.bind(this));
		subscriber.start();

		putSubscriber(this.#alertSubscriberMap, subscriber);

		return Disposable.fromAction(() => {
			deleteSubscriber(this.#alertSubscriberMap, subscriber);

			subscriber.dispose();
		});
	}

	async retrieveTrigger(query) {
		return Gateway.invoke(this.#retrieveTriggerEndpoint, query);
	}

	async retrieveTriggers(query) {
		return Gateway.invoke(this.#retrieveTriggersEndpoint, query);
	}

	async updateTrigger(query) {
		return Gateway.invoke(this.#updateTriggerEndpoint, query);
	}

	async updateTriggers(query) {
		return Gateway.invoke(this.#updateTriggersEndpoint, query);
	}

	subscribeTriggers(query) {
		if (getSubscriber(this.#triggerSubscriberMap, query) !== null) {
			throw new Error('A trigger subscriber already exists');
		}

		const subscriber = new TriggerSubscriber(this, query, this.#schedulePoll.bind(this));
		subscriber.start();

		putSubscriber(this.#triggerSubscriberMap, subscriber);

		return Disposable.fromAction(() => {
			deleteSubscriber(this.#triggerSubscriberMap, subscriber);

			subscriber.dispose();
		});
	}

	async createTemplate(template) {
		return Gateway.invoke(this.#createTemplateEndpoint, template);
	}

	async retrieveTemplates(query) {
		const subscriber = getSubscriber(this.#templateSubscriberMap, query);
		const templates = await Gateway.invoke(this.#retrieveTemplatesEndpoint, query);

		if (subscriber && !subscriber.disposed) {
			subscriber.processTemplates(templates.map(t => object.clone(t)));
		}

		return templates;
	}

	async updateTemplate(template) {
		return Gateway.invoke(this.#updateTemplateEndpoint, template);
	}

	async updateTemplateOrder(templates) {
		return Gateway.invoke(this.#updateTemplateOrderEndpoint, templates);
	}

	async deleteTemplate(template) {
		return Gateway.invoke(this.#deleteTemplateEndpoint, template);
	}

	subscribeTemplates(query) {
		if (getSubscriber(this.#templateSubscriberMap, query) !== null) {
			throw new Error('A template subscriber already exists');
		}

		const subscriber = new TemplateSubscriber(this, query, this.#schedulePoll.bind(this));
		subscriber.start();

		putSubscriber(this.#templateSubscriberMap, subscriber);

		return Disposable.fromAction(() => {
			deleteSubscriber(this.#templateSubscriberMap, subscriber);

			subscriber.dispose();
		});
	}

	async getTargets() {
		return Gateway.invoke(this.#retrieveTargetsEndpoint);
	}

	async getProperties() {
		return Gateway.invoke(this.#retrievePropertiesEndpoint);
	}

	async getOperators() {
		return Gateway.invoke(this.#retrieveOperatorsEndpoint);
	}

	async getModifiers() {
		return Gateway.invoke(this.#retrieveModifiersEndpoint);
	}

	async getPublisherTypes() {
		return Gateway.invoke(this.#retrievePublisherTypesEndpoint);
	}

	async getPublisherTypeDefaults(query) {
		return Gateway.invoke(this.#retrievePublisherTypeDefaultsEndpoint, query);
	}

	async assignPublisherTypeDefault(publisherTypeDefault) {
		return Gateway.invoke(this.#assignPublisherTypeDefaultEndpoint, publisherTypeDefault);
	}

	async deletePublisherTypeDefault(publisherTypeDefault) {
		return Gateway.invoke(this.#deletePublisherTypeDefaultEndpoint, publisherTypeDefault);
	}

	async getMarketDataConfiguration(query) {
		return Gateway.invoke(this.#retrieveMarketDataConfigurationEndpoint, query);
	}

	async assignMarketDataConfiguration(marketDataConfiguration) {
		return Gateway.invoke(this.#assignMarketDataConfigurationEndpoint, marketDataConfiguration);
	}

	async getUser() {
		return Gateway.invoke(this.#retrieveUserEndpoint);
	}

	async getServerVersion() {
		return Gateway.invoke(this.#retrieveVersionEndpoint);
	}

	_onDispose() {
		getSubscribers(this.#alertSubscriberMap).forEach((subscriber) => {
			subscriber.dispose();
		});

		getSubscribers(this.#triggerSubscriberMap).forEach((subscriber) => {
			subscriber.dispose();
		});

		getSubscribers(this.#templateSubscriberMap).forEach((subscriber) => {
			subscriber.dispose();
		});

		this.#alertSubscriberMap = null;
		this.#triggerSubscriberMap = null;
		this.#templateSubscriberMap = null;

		this.#scheduler.dispose();
		this.#scheduler = null;
	}

	async #schedulePoll(action, delay) {
		const scheduler = this.#scheduler;
		let started = false;

		try {
			await scheduler.schedule(() => {
				started = true;

				return action();
			}, delay);
		} catch (error) {
			if (started || !scheduler.disposed) {
				console.error('Unable to schedule HTTP polling.', error);
			}
		}
	}

	#getRequestInterceptorForJwt() {
		return RequestInterceptor.fromDelegate(async (options, endpoint) => {
			try {
				const token = await this.#jwtProvider.getToken();

				options.headers = options.headers || { };
				options.headers.Authorization = `Bearer ${token}`;

				return options;
			} catch {
				throw FailureReason.forRequest({ endpoint: endpoint })
					.addItem(FailureType.REQUEST_IDENTITY_FAILURE)
					.format();
			}
		});
	}

	toString() {
		return '[AdapterForHttp]';
	}
}

function getSubscriber(subscribers, query) {
	const userId = query.user_id;
	const systemId = query.alert_system;

	let returnRef;

	if (subscribers.hasOwnProperty(userId) && subscribers[userId].hasOwnProperty(systemId)) {
		returnRef = subscribers[userId][systemId];
	} else {
		returnRef = null;
	}

	return returnRef;
}

function putSubscriber(subscribers, subscriber) {
	const query = subscriber.getQuery();

	const userId = query.user_id;
	const systemId = query.alert_system;

	if (!subscribers.hasOwnProperty(userId)) {
		subscribers[userId] = { };
	}

	subscribers[userId][systemId] = subscriber;
}

function deleteSubscriber(subscribers, subscriber) {
	if (subscribers === null) {
		return;
	}

	const query = subscriber.getQuery();

	const userId = query.user_id;
	const systemId = query.alert_system;

	delete subscribers[userId][systemId];
}

function getSubscribers(subscribers) {
	return Object.keys(subscribers).reduce((array, userId) => {
		const systems = subscribers[userId];

		return array.concat(Object.keys(systems).map((systemId) => {
			return systems[systemId];
		}));
	}, [ ]);
}

class AlertSubscriber extends Disposable {
	#parent;
	#schedule;

	#query;
	#alerts;

	#pollCounter;

	#started;

	constructor(parent, query, schedule) {
		super();

		this.#parent = parent;
		this.#schedule = schedule;

		this.#query = query;
		this.#alerts = { };

		this.#pollCounter = 0;

		this.#started = false;
	}

	getQuery() {
		return this.#query;
	}

	synchronizeState(alertId, alertState) {
		const alert = this.#alerts[alertId] || null;

		if (alert !== null) {
			alert.alert_state = alertState;
		}
	}

	processAlerts(alerts) {
		const currentAlerts = array.indexBy(alerts, (alert) => alert.alert_id);

		const createdAlerts = Object.keys(currentAlerts)
			.filter((alertId) => !this.#alerts.hasOwnProperty(alertId))
			.map((alertId) => currentAlerts[alertId]);

		const deletedAlerts = Object.keys(this.#alerts)
			.filter((alertId) => !currentAlerts.hasOwnProperty(alertId))
			.map((alertId) => this.#alerts[alertId]);

		const mutatedAlerts = alerts.filter((alert) => {
			let returnVal = true;

			const alertId = alert.alert_id;

			if (this.#alerts.hasOwnProperty(alertId)) {
				const existing = this.#alerts[alertId];

				returnVal = existing.alert_state !== alert.alert_state || existing.last_trigger_date !== alert.last_trigger_date;
			}

			return returnVal;
		});

		const triggeredAlerts = mutatedAlerts.filter((alert) => {
			let returnVal = false;

			const alertId = alert.alert_id;

			if (this.#alerts.hasOwnProperty(alertId)) {
				const existing = this.#alerts[alertId];

				returnVal = existing.last_trigger_date !== alert.last_trigger_date;
			}

			return returnVal;
		});

		createdAlerts.forEach((alert) => {
			this.#alerts[alert.alert_id] = alert;
		});

		mutatedAlerts.forEach((alert) => {
			this.#alerts[alert.alert_id] = alert;
		});

		deletedAlerts.forEach((alert) => {
			delete this.#alerts[alert.alert_id];
		});

		createdAlerts.forEach((alert) => {
			if (this.#pollCounter === 0) {
				this.#parent._onAlertMutated(alert);
			} else {
				this.#parent._onAlertCreated(alert);
			}
		});

		mutatedAlerts.forEach((alert) => {
			this.#parent._onAlertMutated(alert);
		});

		deletedAlerts.forEach((alert) => {
			this.#parent._onAlertDeleted(alert);
		});

		triggeredAlerts.forEach((alert) => {
			this.#parent._onAlertTriggered(alert);
		});
	}

	start() {
		if (this.#started) {
			throw new Error('The alert subscriber has already been started.');
		}

		if (this.disposed) {
			throw new Error('The alert subscriber has been disposed.');
		}

		this.#started = true;

		this.#poll(0);
	}

	#poll(delay) {
		if (!this.#started) {
			return;
		}

		this.#schedule(async () => {
			if (!this.#started) {
				return;
			}

			try {
				await this.#parent.retrieveAlerts(this.#query);
			} catch {
				console.error('Unable to retrieve alerts during HTTP polling.');
			} finally {
				this.#pollCounter++;

				this.#poll(delay || 5000);
			}
		}, delay);
	}

	_onDispose() {
		this.#started = false;
	}

	toString() {
		return '[AdapterForHttp.AlertSubscriber]';
	}
}

class TriggerSubscriber extends Disposable {
	#parent;
	#schedule;

	#query;
	#triggers;

	#pollCounter;

	#started;

	constructor(parent, query, schedule) {
		super();

		this.#parent = parent;
		this.#schedule = schedule;

		this.#query = query;
		this.#triggers = { };

		this.#pollCounter = 0;

		this.#started = false;
	}

	getQuery() {
		return this.#query;
	}

	#processTriggers(triggers) {
		const extractKey = (trigger) => `${trigger.alert_id}-${trigger.trigger_date}`;

		const currentTriggers = array.indexBy(triggers, (trigger) => extractKey(trigger));

		const createdTriggers = Object.keys(currentTriggers)
			.filter((key) => !this.#triggers.hasOwnProperty(key))
			.map((key) => currentTriggers[key]);

		const deletedTriggers = Object.keys(this.#triggers)
			.filter((key) => !currentTriggers.hasOwnProperty(key))
			.map((key) => this.#triggers[key]);

		const mutatedTriggers = triggers.filter((trigger) => {
			let returnVal = true;

			const key = extractKey(trigger);

			if (this.#triggers.hasOwnProperty(key)) {
				const existing = this.#triggers[key];

				returnVal = existing.trigger_status !== trigger.trigger_status || existing.trigger_status_date !== trigger.trigger_status_date;
			}

			return returnVal;
		});

		createdTriggers.forEach((trigger) => {
			this.#triggers[extractKey(trigger)] = trigger;
		});

		mutatedTriggers.forEach((trigger) => {
			this.#triggers[extractKey(trigger)] = trigger;
		});

		deletedTriggers.forEach((trigger) => {
			delete this.#triggers[extractKey(trigger)];
		});

		if (createdTriggers.length > 0) {
			if (this.#pollCounter === 0) {
				this.#parent._onTriggersMutated(createdTriggers);
			} else {
				this.#parent._onTriggersCreated(createdTriggers);
			}
		}

		if (mutatedTriggers.length > 0) {
			this.#parent._onTriggersMutated(mutatedTriggers);
		}

		if (deletedTriggers.length > 0) {
			this.#parent._onTriggersDeleted(deletedTriggers);
		}
	}

	start() {
		if (this.#started) {
			throw new Error('The trigger subscriber has already been started.');
		}

		if (this.disposed) {
			throw new Error('The trigger subscriber has been disposed.');
		}

		this.#started = true;

		this.#poll(0);
	}

	#poll(delay) {
		if (!this.#started) {
			return;
		}

		this.#schedule(async () => {
			if (!this.#started) {
				return;
			}

			try {
				const triggers = await this.#parent.retrieveTriggers(this.#query);

				if (this.#started) {
					this.#processTriggers(triggers.map(t => object.clone(t)));
				}
			} catch {
				return;
			} finally {
				this.#pollCounter++;

				this.#poll(delay || 5000);
			}
		}, delay);
	}

	_onDispose() {
		this.#started = false;
	}

	toString() {
		return '[AdapterForHttp.TriggerSubscriber]';
	}
}

class TemplateSubscriber extends Disposable {
	#parent;
	#schedule;

	#query;
	#templates;

	#pollCounter;

	#started;

	constructor(parent, query, schedule) {
		super();

		this.#parent = parent;
		this.#schedule = schedule;

		this.#query = query;
		this.#templates = { };

		this.#pollCounter = 0;

		this.#started = false;
	}

	getQuery() {
		return this.#query;
	}

	processTemplates(templates) {
		const currentTemplates = array.indexBy(templates, (template) => template.template_id);

		const createdTemplates = Object.keys(currentTemplates)
			.filter((templateId) => !this.#templates.hasOwnProperty(templateId))
			.map((templateId) => currentTemplates[templateId]);

		const deletedTemplates = Object.keys(this.#templates)
			.filter((templateId) => !currentTemplates.hasOwnProperty(templateId))
			.map((templateId) => this.#templates[templateId]);

		const mutatedTemplates = templates.filter((template) => {
			let returnVal = true;

			const templateId = template.template_id;

			if (this.#templates.hasOwnProperty(templateId)) {
				const existing = this.#templates[templateId];

				returnVal = existing.version !== template.version;
			}

			return returnVal;
		});

		createdTemplates.forEach((template) => {
			this.#templates[template.template_id] = template;
		});

		mutatedTemplates.forEach((template) => {
			this.#templates[template.template_id] = template;
		});

		deletedTemplates.forEach((template) => {
			delete this.#templates[template.template_id];
		});

		createdTemplates.forEach((template) => {
			if (this.#pollCounter === 0) {
				this.#parent._onTemplateMutated(template);
			} else {
				this.#parent._onTemplateCreated(template);
			}
		});

		mutatedTemplates.forEach((template) => {
			this.#parent._onTemplateMutated(template);
		});

		deletedTemplates.forEach((template) => {
			this.#parent._onTemplateDeleted(template);
		});
	}

	start() {
		if (this.#started) {
			throw new Error('The template subscriber has already been started.');
		}

		if (this.disposed) {
			throw new Error('The template subscriber has been disposed.');
		}

		this.#started = true;

		this.#poll(0);
	}

	#poll(delay) {
		if (!this.#started) {
			return;
		}

		this.#schedule(async () => {
			if (!this.#started) {
				return;
			}

			try {
				await this.#parent.retrieveTemplates(this.#query);
			} catch {
				return;
			} finally {
				this.#pollCounter++;

				this.#poll(delay || 5000);
			}
		}, delay);
	}

	_onDispose() {
		this.#started = false;
	}

	toString() {
		return '[AdapterForHttp.TemplateSubscriber]';
	}
}
