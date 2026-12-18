import * as assert from '@barchart/common-js/lang/assert.js';

import Condition from '../data/Condition.js';

import PropertyBuilder from './PropertyBuilder.js';
import OperatorBuilder from './OperatorBuilder.js';

/**
 * @public
 * @ignore
 */
export default class ConditionBuilder {
	#operators;
	#properties;
	#condition;

	constructor(operators, properties) {
		this.#operators = operators;
		this.#properties = properties;
		this.#condition = new Condition(null, null);
	}

	get condition() {
		return this.#condition;
	}

	withPropertyBuilder(callback) {
		assert.argumentIsRequired(callback, 'callback', Function);

		const pb = new PropertyBuilder(this.#properties);
		callback(pb);
		const property = pb.build();

		this.#condition = new Condition(property, this.#condition.operator);

		return this;
	}

	withOperatorBuilder(callback) {
		assert.argumentIsRequired(callback, 'callback', Function);

		const ob = new OperatorBuilder(this.#operators);
		callback(ob);
		const operator = ob.build();

		this.#condition = new Condition(this.#condition.property, operator);

		return this;
	}

	build() {
		const selectedProperty = this.#properties.find((item) => item.property_id === this.#condition.property.property_id);

		if (!selectedProperty) {
			throw new Error(`Property has not been set.`);
		}

		if (this.condition.operator && !selectedProperty.valid_operators.includes(this.condition.operator.operator_id)) {
			throw new Error(`The operator is not valid for the selected property.`);
		}

		return this.#condition.toJSON();
	}

	toString() {
		return '[ConditionBuilder]';
	}
}
