import * as assert from '@barchart/common-js/lang/assert.js';

import Property from '../data/Property.js';

/**
 * @public
 * @ignore
 */
export default class PropertyBuilder {
	#properties;
	#property;

	constructor(properties) {
		this.#properties = properties;
		this.#property = new Property(null, null, null);
	}

	withProperty(property) {
		assert.argumentIsRequired(property, 'property', String);

		const selectedProperty = this.#properties.find((item) => property.toLowerCase() === item.accessor.join('').toLowerCase());

		if (!selectedProperty) {
			throw new Error(`Property [ ${property} ] not found.`);
		}

		this.#property = new Property(selectedProperty.property_id, this.#property.identifier, this.#property.display);

		return this;
	}

	withIdentifier(identifier) {
		assert.argumentIsRequired(identifier, 'identifier', String);

		this.#property = new Property(this.#property.property_id, identifier, this.#property.display);

		return this;
	}

	withDisplay(display) {
		assert.argumentIsRequired(display, 'display', String);

		this.#property = new Property(this.#property.property_id, this.#property.identifier, display);

		return this;
	}

	get property() {
		return this.#property;
	}

	build() {
		return this.#property.toJSON();
	}

	toString() {
		return '[PropertyBuilder]';
	}
}
