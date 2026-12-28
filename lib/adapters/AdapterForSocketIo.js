import io from 'socket.io-client';
import { v4 } from 'uuid';

import * as assert from '@barchart/common-js/lang/assert.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import * as promise from '@barchart/common-js/lang/promise.js';

import AdapterBase from './AdapterBase.js';
import JwtProvider from '../security/JwtProvider.js';

// The backend waits up to 120 seconds for an alert to start before responding.
const REQUEST_TIMEOUT_MILLISECONDS = 150000;

class ConnectionState {
	#description;

	#canTransmit;
	#canReceive;

	#canConnect;
	#canDisconnect;

	constructor(description, canTransmit, canReceive, canConnect, canDisconnect) {
		assert.argumentIsRequired(description, 'description', String);
		assert.argumentIsRequired(canTransmit, 'canTransmit', Boolean);
		assert.argumentIsRequired(canReceive, 'canReceive', Boolean);
		assert.argumentIsRequired(canConnect, 'canConnect', Boolean);
		assert.argumentIsRequired(canDisconnect, 'canDisconnect', Boolean);

		this.#description = description;

		this.#canTransmit = canTransmit;
		this.#canReceive = canReceive;

		this.#canConnect = canConnect;
		this.#canDisconnect = canDisconnect;
	}

	getDescription() {
		return this.#description;
	}

	getCanTransmit() {
		return this.#canTransmit;
	}

	getCanReceive() {
		return this.#canReceive;
	}

	getCanConnect() {
		return this.#canConnect;
	}

	getCanDisconnect() {
		return this.#canDisconnect;
	}

	toString() {
		return `[ConnectionState (description: ${this.#description})]`;
	}
}

ConnectionState.Connecting = new ConnectionState('connecting', false, false, false, true);
ConnectionState.Connected = new ConnectionState('connected', true, true, false, true);
ConnectionState.Disconnecting = new ConnectionState('disconnecting', false, false, false, false);
ConnectionState.Disconnected = new ConnectionState('disconnected', false, false, true, false);

/**
 * A backend communication strategy implemented with the [Socket.IO](https://socket.io/docs/) library.
 * The Socket.IO will use a WebSocket in modern browsers.
 *
 * @public
 * @exported
 * @extends {AdapterBase}
 */
export default class AdapterForSocketIo extends AdapterBase {
	#socket;
	#connectionState;
	#rejectConnection;

	#requestMap;

	#alertSubscriberMap;
	#triggerSubscriberMap;
	#templateSubscriberMap;

	#jwtProvider;

	constructor(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged) {
		super(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged);

		this.#socket = null;
		this.#connectionState = ConnectionState.Disconnected;
		this.#rejectConnection = null;

		this.#requestMap = new Map();

		this.#alertSubscriberMap = {};
		this.#triggerSubscriberMap = {};
		this.#templateSubscriberMap = {};

		this.#jwtProvider = null;
	}

	async connect(jwtProvider) {
		return promise.build((resolve, reject) => {
			assert.argumentIsOptional(jwtProvider, 'jwtProvider', JwtProvider, 'JwtProvider');

			if (this.disposed || !this.#connectionState.getCanConnect()) {
				throw new Error('Unable to connect.');
			}

			this.#jwtProvider = jwtProvider || null;
			this.#rejectConnection = reject;

			this.#changeConnectionState(ConnectionState.Connecting);

			if (this.disposed) {
				return;
			}

			let protocol;

			if (this.secure) {
				protocol = 'https';
			} else {
				protocol = 'http';
			}

			const socket = io.connect(`${protocol}://${this.host}:${this.port}`, {transports: ['websocket'], secure: this.secure, forceNew: true});
			this.#socket = socket;

			let previouslyConnected = false;

			socket.on('connect', () => {
				if (socket !== this.#socket) {
					return;
				}

				this.#changeConnectionState(ConnectionState.Connected);

				this.#rejectConnection = null;
				resolve(this);

				if (previouslyConnected && !this.disposed) {
					const subscribers = [ ...getSubscribers(this.#alertSubscriberMap), ...getSubscribers(this.#triggerSubscriberMap), ...getSubscribers(this.#templateSubscriberMap) ];

					subscribers.forEach((subscriber) => this.#subscribe(subscriber));
				}

				previouslyConnected = true;
			});

			socket.on('disconnect', () => {
				if (socket === this.#socket) {
					this.#rejectRequests(new Error('The Socket.IO connection was disconnected.'));
				}
			});

			socket.on('reconnecting', () => {
				this.#changeConnectionState(ConnectionState.Connecting);
			});

			socket.on('response', (data) => {
				const request = this.#requestMap.get(data.requestId);

				if (request) {
					this.#requestMap.delete(data.requestId);

					request.resolve(data.response);
				}
			});

			this.#socket.on('alert/created', (alert) => {
				this._onAlertCreated(alert);
			});

			this.#socket.on('alert/mutated', (alert) => {
				this._onAlertMutated(alert);
			});

			this.#socket.on('alert/deleted', (alert) => {
				this._onAlertDeleted(alert);
			});

			this.#socket.on('alert/triggered', (alert) => {
				this._onAlertTriggered(alert);
			});

			this.#socket.on('template/created', (template) => {
				this._onTemplateCreated(template);
			});

			this.#socket.on('template/mutated', (template) => {
				this._onTemplateMutated(template);
			});

			this.#socket.on('template/deleted', (template) => {
				this._onTemplateDeleted(template);
			});

			this.#socket.on('triggers/created', (triggers) => {
				this._onTriggersCreated(triggers);
			});

			this.#socket.on('triggers/mutated', (triggers) => {
				this._onTriggersMutated(triggers);
			});

			this.#socket.on('triggers/deleted', (triggers) => {
				this._onTriggersDeleted(triggers);
			});
		});
	}

	async createAlert(alert) {
		return this.#sendRequestToServer('alerts/create', alert, true);
	}

	async retrieveAlert(alert) {
		return this.#sendRequestToServer('alerts/retrieve', alert, true);
	}

	async retrieveAlerts(query) {
		return this.#sendRequestToServer('alerts/retrieve/user', query, true);
	}

	async updateAlert(alert) {
		return this.#sendRequestToServer('alerts/update', alert, true);
	}

	async updateAlertsForUser(query) {
		return this.#sendRequestToServer('alerts/update/user', query, true);
	}

	async deleteAlert(alert) {
		return this.#sendRequestToServer('alerts/delete', alert, true);
	}

	subscribeAlerts(query) {
		if (getSubscriber(this.#alertSubscriberMap, query) !== null) {
			throw new Error('An alert subscriber already exists');
		}

		const subscriber = new AlertSubscriber(this, query, this.#sendSubscriptionToServer.bind(this));
		this.#subscribe(subscriber);

		putSubscriber(this.#alertSubscriberMap, subscriber);

		return Disposable.fromAction(() => {
			deleteSubscriber(this.#alertSubscriberMap, subscriber);

			subscriber.dispose();
		});
	}

	async retrieveTrigger(query) {
		return this.#sendRequestToServer('alert/triggers/retrieve', query, true);
	}

	async retrieveTriggers(query) {
		return this.#sendRequestToServer('alert/triggers/retrieve/user', query, true);
	}

	async updateTrigger(query) {
		return this.#sendRequestToServer('alert/triggers/update', query, true);
	}

	async updateTriggers(query) {
		return this.#sendRequestToServer('alert/triggers/update/user', query, true);
	}

	subscribeTriggers(query) {
		if (getSubscriber(this.#triggerSubscriberMap, query) !== null) {
			throw new Error('A trigger subscriber already exists');
		}

		const subscriber = new TriggerSubscriber(this, query, this.#sendSubscriptionToServer.bind(this));
		this.#subscribe(subscriber);

		putSubscriber(this.#triggerSubscriberMap, subscriber);

		return Disposable.fromAction(() => {
			deleteSubscriber(this.#triggerSubscriberMap, subscriber);

			subscriber.dispose();
		});
	}

	async createTemplate(template) {
		return this.#sendRequestToServer('templates/create', template, true);
	}

	async retrieveTemplates(query) {
		return this.#sendRequestToServer('templates/retrieve/user', query, true);
	}

	async updateTemplate(template) {
		return this.#sendRequestToServer('templates/update', template, true);
	}

	async updateTemplateOrder(template) {
		return this.#sendRequestToServer('templates/batch/sorting', template, true);
	}

	async deleteTemplate(template) {
		return this.#sendRequestToServer('templates/delete', template, true);
	}

	subscribeTemplates(query) {
		if (getSubscriber(this.#templateSubscriberMap, query) !== null) {
			throw new Error('A template subscriber already exists');
		}

		const subscriber = new TemplateSubscriber(this, query, this.#sendSubscriptionToServer.bind(this));
		this.#subscribe(subscriber);

		putSubscriber(this.#templateSubscriberMap, subscriber);

		return Disposable.fromAction(() => {
			deleteSubscriber(this.#templateSubscriberMap, subscriber);

			subscriber.dispose();
		});
	}

	async getTargets() {
		return this.#sendRequestToServer('alert/targets/retrieve', {});
	}

	async getProperties() {
		return this.#sendRequestToServer('alert/targets/properties/retrieve', {});
	}

	async getOperators() {
		return this.#sendRequestToServer('alert/operators/retrieve', {});
	}

	async getModifiers() {
		return this.#sendRequestToServer('alert/modifiers/retrieve', {});
	}

	async getPublisherTypes() {
		return this.#sendRequestToServer('alert/publishers/retrieve', {});
	}

	async getPublisherTypeDefaults(query) {
		return this.#sendRequestToServer('alert/publishers/default/retrieve', query, true);
	}

	async assignPublisherTypeDefault(publisherTypeDefault) {
		return this.#sendRequestToServer('alert/publishers/default/update', publisherTypeDefault, true);
	}

	async deletePublisherTypeDefault(publisherTypeDefault) {
		return this.#sendRequestToServer('alert/publishers/default/delete', publisherTypeDefault, true);
	}

	async getMarketDataConfiguration(query) {
		return this.#sendRequestToServer('alert/market/configuration/retrieve', query, true);
	}

	async assignMarketDataConfiguration(marketDataConfiguration) {
		return this.#sendRequestToServer('alert/market/configuration/update', marketDataConfiguration, true);
	}

	async getUser() {
		return this.#sendRequestToServer('user/retrieve', {}, true);
	}

	async getServerVersion() {
		return this.#sendRequestToServer('server/version', {});
	}

	_onDispose() {
		const error = new Error('The Socket.IO adapter was disposed.');

		this.#rejectConnection?.(error);
		this.#rejectConnection = null;
		this.#rejectRequests(error);

		const socket = this.#socket;
		this.#socket = null;
		socket?.disconnect();

		this.#alertSubscriberMap = null;
		this.#triggerSubscriberMap = null;
		this.#templateSubscriberMap = null;
	}

	async #sendToServer(channel, payload, secure) {
		const socket = this.#socket;

		if (!socket?.connected || !this.#connectionState.getCanTransmit()) {
			throw new Error('Unable to send data. The socket is not connected.');
		}

		const requests = this.#requestMap;
		let jwtData = null;

		if (!(this.#jwtProvider === null || !secure)) {
			const token = await this.#jwtProvider.getToken();

			jwtData = { };

			jwtData.token = token;
			jwtData.source = this.#jwtProvider.source;
		}

		if (requests !== this.#requestMap) {
			throw new Error('The Socket.IO connection was disconnected before sending data.');
		}

		if (jwtData !== null) {
			payload.context = jwtData;
		}

		return socket.emit(channel, payload);
	}

	async #sendRequestToServer(channel, payload, secure) {
		const requestId = v4();
		const requests = this.#requestMap;

		let timeoutToken;

		const response = promise.build((resolve, reject) => {
			requests.set(requestId, { resolve, reject });

			timeoutToken = setTimeout(() => reject(new Error('The Socket.IO request timed out.')), REQUEST_TIMEOUT_MILLISECONDS);
		});

		try {
			const [ result ] = await Promise.all([ response, this.#sendToServer('request/' + channel, {requestId: requestId, request: payload}, secure) ]);

			return result;
		} finally {
			clearTimeout(timeoutToken);
			requests.delete(requestId);
		}
	}

	#rejectRequests(error) {
		const requests = this.#requestMap;
		this.#requestMap = new Map();

		requests.forEach((request) => request.reject(error));
		requests.clear();
	}

	async #subscribe(subscriber) {
		try {
			await subscriber.subscribe();
		} catch {
			if (!this.disposed) {
				console.error('Unable to initialize a Socket.IO subscription.');
			}
		}
	}

	async #sendSubscriptionToServer(channel, payload, secure) {
		return this.#sendToServer('subscribe/' + channel, payload, secure);
	}

	#changeConnectionState(connectionState) {
		if (this.#connectionState !== connectionState) {
			this.#connectionState = connectionState;

			this._onConnectionStatusChanged(this.#connectionState.getDescription());
		}
	}

	toString() {
		return '[AdapterForSocketIo]';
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
	#query;
	#sendSubscription;

	constructor(parent, query, sendSubscription) {
		super();

		this.#parent = parent;
		this.#query = query;
		this.#sendSubscription = sendSubscription;
	}

	getQuery() {
		return this.#query;
	}


	async subscribe() {
		if (this.disposed) {
			throw new Error('The alert subscriber has been disposed.');
		}

		await this.#sendSubscription('alerts/events', this.#query, true);

		if (this.disposed) {
			return;
		}

		const alerts = await this.#parent.retrieveAlerts(this.#query);

		if (this.disposed) {
			return;
		}

		alerts.forEach((alert) => {
			this.#parent._onAlertMutated(alert);
		});
	}

	toString() {
		return '[AdapterForSocketIo.AlertSubscriber]';
	}
}

class TriggerSubscriber extends Disposable {
	#parent;
	#query;
	#sendSubscription;

	constructor(parent, query, sendSubscription) {
		super();

		this.#parent = parent;
		this.#query = query;
		this.#sendSubscription = sendSubscription;
	}

	getQuery() {
		return this.#query;
	}

	async subscribe() {
		if (this.disposed) {
			throw new Error('The trigger subscriber has been disposed.');
		}

		await this.#sendSubscription('triggers/events', this.#query, true);

		if (this.disposed) {
			return;
		}

		const triggers = await this.#parent.retrieveTriggers(this.#query);

		if (this.disposed) {
			return;
		}

		this.#parent._onTriggersMutated(triggers);
	}

	toString() {
		return '[AdapterForSocketIo.TriggerSubscriber]';
	}
}

class TemplateSubscriber extends Disposable {
	#parent;
	#query;
	#sendSubscription;

	constructor(parent, query, sendSubscription) {
		super();

		this.#parent = parent;
		this.#query = query;
		this.#sendSubscription = sendSubscription;
	}

	getQuery() {
		return this.#query;
	}

	async subscribe() {
		if (this.disposed) {
			throw new Error('The template subscriber has been disposed.');
		}

		await this.#sendSubscription('templates/events', this.#query, true);

		if (this.disposed) {
			return;
		}

		const templates = await this.#parent.retrieveTemplates(this.#query);

		if (this.disposed) {
			return;
		}

		templates.forEach((alert) => {
			this.#parent._onTemplateMutated(alert);
		});
	}

	toString() {
		return '[AdapterForSocketIo.TemplateSubscriber]';
	}
}
