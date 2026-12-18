import * as assert from '@barchart/common-js/lang/assert.js';

import Schedule from '../data/Schedule.js';

/**
 * @public
 * @ignore
 */
export default class ScheduleBuilder {
	#schedule;

	constructor() {
		this.#schedule = new Schedule(null, null, null);
	}

	withDay(day) {
		assert.argumentIsRequired(day, 'day', String);

		this.#schedule = new Schedule(day, this.#schedule.time, this.#schedule.timezone);

		return this;
	}

	withTime(time) {
		assert.argumentIsRequired(time, 'time', String);

		this.#schedule = new Schedule(this.#schedule.day, time, this.#schedule.timezone);

		return this;
	}

	withTimezone(timezone) {
		assert.argumentIsRequired(timezone, 'timezone', String);

		this.#schedule = new Schedule(this.#schedule.day, this.#schedule.time, timezone);

		return this;
	}

	get schedule() {
		return this.#schedule;
	}

	build() {
		return this.#schedule.toJSON();
	}

	toString() {
		return '[ScheduleBuilder]';
	}
}
