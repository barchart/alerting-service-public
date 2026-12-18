import * as assert from '@barchart/common-js/lang/assert.js';

import ConditionBuilder from './ConditionBuilder.js';
import PublisherBuilder from './PublisherBuilder.js';
import ScheduleBuilder from './ScheduleBuilder.js';

import Alert from '../data/Alert.js';

/**
 * @public
 * @ignore
 */
export default class AlertBuilder {
	#alert;
	#operators;
	#properties;
	#publishersType;

	constructor(operators, properties, publishersType) {
		this.#alert = new Alert();
		this.#operators = operators;
		this.#properties = properties;
		this.#publishersType = publishersType;
	}

	get operators() {
		return this.#operators;
	}

	get properties() {
		return this.#properties;
	}

	get publishersType() {
		return this.#publishersType;
	}

	withAlertId(alertId) {
		assert.argumentIsRequired(alertId, 'alertId', String);

		this.#alert = new Alert(alertId, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withName(name) {
		assert.argumentIsRequired(name, 'name', String);

		this.#alert = new Alert(this.#alert.alert_id, name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withAlertSystem(alertSystem) {
		assert.argumentIsRequired(alertSystem, 'alertSystem', String);

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, alertSystem, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withUserId(userId) {
		assert.argumentIsRequired(userId, 'userId', String);

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, userId, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withUserNotes(userNotes) {
		assert.argumentIsRequired(userNotes, 'userNotes', String);

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, userNotes);

		return this;
	}

	withAlertBehavior(alertBehavior) {
		assert.argumentIsRequired(alertBehavior, 'alertBehavior', String);

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, alertBehavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withAlertType(alertType) {
		assert.argumentIsRequired(alertType, 'alertType', String);

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, alertType, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withConditionBuilder(callback) {
		assert.argumentIsRequired(callback, 'callback', Function);

		const cb = new ConditionBuilder(this.#operators, this.#properties);

		callback(cb);

		const condition = cb.build();

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, [...this.#alert.conditions, condition], this.#alert.publishers, this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withPublisherBuilder(callback) {
		assert.argumentIsRequired(callback, 'callback', Function);

		const pb = new PublisherBuilder(this.#publishersType);

		callback(pb);

		const publisher = pb.build();

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, [...this.#alert.publishers, publisher], this.#alert.schedules, this.#alert.user_notes);

		return this;
	}

	withScheduleBuilder(callback) {
		assert.argumentIsRequired(callback, 'callback', Function);

		const sb = new ScheduleBuilder(this.#publishersType);

		callback(sb);

		const schedule = sb.build();

		this.#alert = new Alert(this.#alert.alert_id, this.#alert.name, this.#alert.user_id, this.#alert.alert_system, this.#alert.alert_type, this.#alert.alert_behavior, this.#alert.conditions, this.#alert.publishers, [...this.#alert.schedules, schedule], this.#alert.user_notes);

		return this;
	}


	build() {
		return this.#alert.toJSON();
	}

	static fromJSON(json, operators, properties, publishersType) {
		const alertBuilder = new AlertBuilder(operators, properties, publishersType);

		alertBuilder.#alert = new Alert(json.alert_id, json.name, json.user_id, json.alert_system, json.alert_type, json.alert_behavior, json.conditions, json.publishers, json.schedules, json.user_notes);

		return alertBuilder;
	}

	toString() {
		return '[AlertBuilder]';
	}
}
