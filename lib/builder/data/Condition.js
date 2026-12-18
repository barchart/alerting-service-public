/**
 * @public
 * @ignore
 */
export default class Condition {
	#property;
	#operator;

	constructor(property, operator) {
		this.#property = Object.assign({}, property);
		this.#operator = Object.assign({}, operator);
	}

	get property() {
		return this.#property;
	}

	get operator() {
		return this.#operator;
	}

	toJSON() {
		return {
			property: Object.assign({}, this.#property),
			operator: Object.assign({}, this.#operator)
		};
	}

	toString() {
		return '[Condition]';
	}
}
