/**
 * @public
 * @ignore
 */
export default class Publisher {
	#type;

	#useDefaultRecipient;
	#recipient;

	#format;
	#title;

	constructor(publisher_type_id, use_default_recipient, recipient, format, title) {
		this.#type = {};
		this.#type.publisher_type_id = publisher_type_id || null;

		this.#useDefaultRecipient = use_default_recipient || false;
		this.#recipient = recipient || null;

		this.#format = format || null;
		this.#title = title || null;
	}

	get type() {
		return this.#type;
	}

	get publisher_type_id() {
		return this.#type.publisher_type_id;
	}

	get use_default_recipient() {
		return this.#useDefaultRecipient;
	}

	get recipient() {
		return this.#recipient;
	}

	get format() {
		return this.#format;
	}

	get title() {
		return this.#title;
	}


	toJSON() {
		return {
			type: Object.assign({}, this.#type),
			recipient: this.#recipient,
			use_default_recipient: this.#useDefaultRecipient,
			format: this.#format,
			title: this.#title
		};
	}

	toString() {
		return '[Publisher]';
	}
}
