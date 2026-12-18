import * as assert from '@barchart/common-js/lang/assert.js';

import Modifier from '../data/Modifier.js';

/**
 * @public
 * @ignore
 */
export default class ModifierBuilder {
	#modifier;

	constructor() {
		this.#modifier = new Modifier(null, null);
	}

	withModifier(modifier) {
		assert.argumentIsRequired(modifier, 'modifier', Number);

		this.#modifier = new Modifier(modifier, this.#modifier.value);

		return this;
	}

	withValue(value) {
		assert.argumentIsRequired(value, 'value', String);

		this.#modifier = new Modifier(this.#modifier.modifier_id, value);

		return this;
	}

	get modifier() {
		return this.#modifier;
	}

	build() {
		return this.#modifier.toJSON();
	}

	toString() {
		return '[ModifierBuilder]';
	}
}
