/**
 * @public
 * @ignore
 */
export default class Modifier {
	#modifierId;
	#value;

	constructor(modifier_id, value) {
		this.#modifierId = modifier_id || null;
		this.#value = value || null;
	}

	get modifier_id() {
		return this.#modifierId;
	}

	get value() {
		return this.#value;
	}

	toJSON() {
		return {
			modifier_id: this.#modifierId,
			value: this.#value
		};
	}

	toString() {
		return '[Modifier]';
	}
}
