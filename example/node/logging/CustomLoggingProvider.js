import log4js from 'log4js';

import Logger from '../../../lib/logging/Logger.js';
import LoggerProvider from '../../../lib/logging/LoggerProvider.js';

const configuration = {
	"categories": {
		"default": { "appenders": [ "console" ], "level": "debug" }
	},
	"appenders": {
		"console": {
			"type": "console",
			"layout": {
				"type": "pattern",
				"pattern": "[%p] %c - %m%"
			}
		}
	}
};

class CustomLoggingProvider extends LoggerProvider {
	#configured;

	constructor() {
		super();

		this.#configured = false;
	}

	getLogger(category) {
		if (!this.#configured) {
			log4js.configure(configuration);

			this.#configured = true;
		}

		return new CustomLogger(log4js.getLogger(category));
	}

	toString() {
		return '[CustomLoggingProvider]';
	}
}

class CustomLogger extends Logger {
	#logger;

	constructor(logger) {
		super();

		this.#logger = logger;
	}

	log() {
		this.info.apply(this, arguments);
	}

	trace() {
		this.#logger.trace.apply(this.#logger, arguments);
	}

	debug() {
		this.#logger.debug.apply(this.#logger, arguments);
	}

	info() {
		this.#logger.info.apply(this.#logger, arguments);
	}

	warn() {
		this.#logger.warn.apply(this.#logger, arguments);
	}

	error() {
		this.#logger.error.apply(this.#logger, arguments);
	}

	toString() {
		return '[CustomLogger]';
	}
}

export default CustomLoggingProvider;
