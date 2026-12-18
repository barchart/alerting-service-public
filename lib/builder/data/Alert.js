/**
 * @public
 * @ignore
 */
export default class Alert {
	#alertId;
	#name;
	#userId;
	#alertSystem;
	#alertType;
	#userNotes;
	#alertBehavior;

	#conditions;
	#publishers;
	#schedules;

	constructor(alertId, name, userId, alertSystem, alertType, alertBehavior, conditions, publishers, schedules, userNotes) {
		this.#alertId = alertId || null;
		this.#name = name || null;
		this.#userId = userId || null;
		this.#alertSystem = alertSystem || null;
		this.#alertType = alertType || null;
		this.#userNotes = userNotes || null;
		this.#alertBehavior = alertBehavior || 'terminate';

		this.#conditions = conditions || [];
		this.#publishers = publishers || [];
		this.#schedules = schedules || [];
	}

	get alert_id() {
		return this.#alertId;
	}

	get user_id() {
		return this.#userId;
	}

	get name() {
		return this.#name;
	}

	get alert_system() {
		return this.#alertSystem;
	}

	get alert_type() {
		return this.#alertType;
	}

	get user_notes() {
		return this.#userNotes;
	}

	get alert_behavior() {
		return this.#alertBehavior;
	}

	get conditions() {
		return this.#conditions;
	}

	get publishers() {
		return this.#publishers;
	}

	get schedules() {
		return this.#schedules;
	}

	toJSON() {
		const alertJson = {
			name: this.#name,
			user_id: this.#userId,
			alert_system: this.#alertSystem,
			alert_type: this.#alertType,
			alert_behavior: this.#alertBehavior,
			user_notes: this.#userNotes,
			conditions: [],
			publishers: [],
			schedules: []
		};

		if (this.#alertId) {
			alertJson.alert_id = this.#alertId;
		}

		if (this.#conditions.length > 0) {
			alertJson.conditions = this.#conditions.map((condition) => {
				return condition;
			});
		}

		if (this.#publishers.length > 0) {
			alertJson.publishers = this.#publishers.map((publisher) => {
				return publisher;
			});
		}

		if (this.#schedules.length > 0) {
			alertJson.schedules = this.#schedules.map((schedule) => {
				return schedule;
			});
		}

		return alertJson;
	}

	toString() {
		return '[Alert]';
	}
}
