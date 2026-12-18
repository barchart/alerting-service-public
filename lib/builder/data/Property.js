/**
 * @public
 * @ignore
 */
export default class Property {
	#propertyId;
	#target;

	constructor(propertyId, identifier, display) {
		this.#propertyId = propertyId || null;
		this.#target = {};
		this.#target.identifier = identifier || null;
		this.#target.display = display || null;
	}

	get property_id() {
		return this.#propertyId;
	}

	get identifier() {
		return this.#target.identifier;
	}

	get display() {
		return this.#target.display;
	}

	get target() {
		return this.#target;
	}

	toJSON() {
		return {
			property_id: this.#propertyId,
			target: Object.assign({}, this.#target)
		};
	}

	toString() {
		return '[Property]';
	}
}
