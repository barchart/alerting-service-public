/**
 * @public
 * @ignore
 */
export default class Schedule {
	#day;
	#time;
	#timezone;

	constructor(day, time, timezone) {
		this.#day = day || null;
		this.#time = time || null;
		this.#timezone = timezone || null;
	}

	get day() {
		return this.#day;
	}

	get time() {
		return this.#time;
	}

	get timezone() {
		return this.#timezone;
	}

	toJSON() {
		return {
			day: this.#day,
			time: this.#time,
			timezone: this.#timezone,
		};
	}

	toString() {
		return '[Schedule]';
	}
}
