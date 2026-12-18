/**
 * @public
 * @ignore
 */
export default class Operator {
	#operatorId;
	#operand;
	#modifiers;

	constructor(operator_id, operand, modifiers) {
		this.#operatorId = operator_id || null;
		this.#operand = operand || null;
		this.#modifiers = modifiers || [];
	}

	get operator_id() {
		return this.#operatorId;
	}

	get operand() {
		return this.#operand;
	}

	get modifiers() {
		return this.#modifiers;
	}

	toJSON() {
		const operator = {
			operator_id: this.#operatorId,
			operand: this.#operand,
		};

		if (this.#modifiers && this.#modifiers.length > 0) {
			operator.modifiers = this.#modifiers;
		}

		return operator;
	}

	toString() {
		return '[Operator]';
	}
}
