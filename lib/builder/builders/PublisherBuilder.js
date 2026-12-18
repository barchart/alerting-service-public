import * as assert from '@barchart/common-js/lang/assert.js';

import Publisher from '../data/Publisher.js';

/**
 * @public
 * @ignore
 */
export default class PublisherBuilder {
	#publisherTypes;
	#publisher;

	constructor(publisherTypes) {
		assert.argumentIsRequired(publisherTypes, 'publisherTypes', Array);

		this.#publisherTypes = publisherTypes;
		this.#publisher = new Publisher(null, null, null, null);
	}

	withType(type) {
		assert.argumentIsRequired(type, 'type', String);

		const selectedType = this.#publisherTypes.find((defaultType) => type.toLowerCase() === defaultType.transport.toLowerCase());

		if (!selectedType) {
			throw new Error(`Publisher type [ ${type} ] not found.`);
		}

		this.#publisher = new Publisher(selectedType.publisher_type_id, this.#publisher.use_default_recipient, this.#publisher.recipient, this.#publisher.format, this.#publisher.title);

		return this;
	}

	withUseDefaultRecipient() {
		this.#publisher = new Publisher(this.#publisher.publisher_type_id, true, null, this.#publisher.format, this.#publisher.title);

		return this;
	}

	withRecipient(recipient) {
		assert.argumentIsRequired(recipient, 'recipient', String);

		this.#publisher = new Publisher(this.#publisher.publisher_type_id, false, recipient, this.#publisher.format, this.#publisher.title);

		return this;
	}

	withFormat(format) {
		assert.argumentIsRequired(format, 'format', String);

		this.#publisher = new Publisher(this.#publisher.publisher_type_id, this.#publisher.use_default_recipient, this.#publisher.recipient, format, this.#publisher.title);

		return this;
	}

	withTitle(title) {
		assert.argumentIsRequired(title, 'title', String);

		this.#publisher = new Publisher(this.#publisher.publisher_type_id, this.#publisher.use_default_recipient, this.#publisher.recipient, this.#publisher.format, title);

		return this;
	}

	get publisher() {
		return this.#publisher;
	}

	build() {
		return this.#publisher.toJSON();
	}

	toString() {
		return '[PublisherBuilder]';
	}
}
