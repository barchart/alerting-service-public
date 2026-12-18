import * as assert from '@barchart/common-js/lang/assert.js';

import Operator from '../data/Operator.js';

import ModifierBuilder from './ModifierBuilder.js';

/**
 * @public
 * @ignore
 */
export default class OperatorBuilder {
	#operators;
	#operator;

	constructor(operators) {
		this.#operators = operators;
		this.#operator = new Operator(null, null, null);
	}

	withOperator(operator) {
		assert.argumentIsRequired(operator, 'operator', String);

		const selectedOperator = this.#operators.find((item) => operator.toLowerCase() === item.operator_name.toLowerCase());

		if (!selectedOperator) {
			throw new Error(`Operator [ ${operator} ] not found.`);
		}

		this.#operator = new Operator(selectedOperator.operator_id, this.#operator.operand, this.#operator.modifiers);

		return this;
	}

	withOperand(operand) {
		this.#operator = new Operator(this.#operator.operator_id, operand, this.#operator.modifiers);

		return this;
	}

	withModifierBuilder(callback) {
		assert.argumentIsRequired(callback, 'callback', Function);

		const mb = new ModifierBuilder();
		callback(mb);
		const modifier = mb.build();

		this.#operator = new Operator(this.#operator.operator_id, this.#operator.operand, [...this.#operator.modifiers, modifier]);

		return this;
	}


	get operator() {
		return this.#operator;
	}

	build() {
		return this.#operator.toJSON();
	}

	toString() {
		return '[OperatorBuilder]';
	}
}
