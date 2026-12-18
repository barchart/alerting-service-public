import Logger from './Logger.js';
import LoggerProvider from './LoggerProvider.js';

/**
 * Container for static functions which control logging within the SDK.
 *
 * @public
 * @exported
 */
export default class LoggerFactory {
	static #provider = null;

	constructor() {

	}

	/**
	 * Configures the SDK to write log messages to the console.
	 *
	 * @public
	 * @static
	 */
	static configureForConsole() {
		LoggerFactory.configure(new ConsoleLoggerProvider());
	}

	/**
	 * Configures the SDK to mute all log messages.
	 *
	 * @public
	 * @static
	 */
	static configureForSilence() {
		LoggerFactory.configure(new EmptyLoggerProvider());
	}

	/**
	 * Configures the library to delegate any log messages to a custom
	 * implementation of the {@link LoggerProvider} class.
	 *
	 * @public
	 * @static
	 * @param {LoggerProvider} provider
	 */
	static configure(provider) {
		if (LoggerFactory.#provider === null && provider instanceof LoggerProvider) {
			LoggerFactory.#provider = provider;
		}
	}

	/**
	 * Returns an instance of {@link Logger} for a specific category.
	 *
	 * @public
	 * @static
	 * @param {String} category
	 * @returns {Logger}
	 */
	static getLogger(category) {
		if (LoggerFactory.#provider === null) {
			LoggerFactory.configureForConsole();
		}

		return LoggerFactory.#provider.getLogger(category);
	}

	toString() {
		return '[LoggerFactory]';
	}
}

class ConsoleLoggerProvider extends LoggerProvider {
	static #consoleLogger = null;

	constructor() {
		super();
	}

	getLogger(category) {
		if (ConsoleLoggerProvider.#consoleLogger === null) {
			ConsoleLoggerProvider.#consoleLogger = new ConsoleLogger();
		}

		return ConsoleLoggerProvider.#consoleLogger;
	}

	toString() {
		return '[ConsoleLoggerProvider]';
	}
}

class ConsoleLogger extends Logger {
	constructor() {
		super();
	}

	log() {
		try {
			console.log.apply(console, arguments);
		} catch (e) {

		}
	}

	trace() {
		try {
			console.trace.apply(console, arguments);
		} catch (e) {

		}
	}

	debug() {
		try {
			console.debug.apply(console, arguments);
		} catch(e) {

		}
	}

	info() {
		try {
			console.info.apply(console, arguments);
		} catch(e) {

		}
	}

	warn() {
		try {
			console.warn.apply(console, arguments);
		} catch(e) {

		}
	}

	error() {
		try {
			console.error.apply(console, arguments);
		} catch(e) {

		}
	}

	toString() {
		return '[ConsoleLogger]';
	}
}

class EmptyLoggerProvider extends LoggerProvider {
	static #emptyLogger = null;

	constructor() {
		super();
	}

	getLogger(category) {
		if (EmptyLoggerProvider.#emptyLogger === null) {
			EmptyLoggerProvider.#emptyLogger = new EmptyLogger();
		}

		return EmptyLoggerProvider.#emptyLogger;
	}

	toString() {
		return '[EmptyLoggerProvider]';
	}
}

class EmptyLogger extends Logger {
	constructor() {
		super();
	}

	log() {
		return;
	}

	trace() {
		return;
	}

	debug() {
		return;
	}

	info() {
		return;
	}

	warn() {
		return;
	}

	error() {
		return;
	}

	toString() {
		return '[ConsoleLogger]';
	}
}
