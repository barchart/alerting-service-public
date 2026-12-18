import * as assert from '@barchart/common-js/lang/assert.js';
import Disposable from '@barchart/common-js/lang/Disposable.js';
import * as is from '@barchart/common-js/lang/is.js';
import * as random from '@barchart/common-js/lang/random.js';
import Scheduler from '@barchart/common-js/timing/Scheduler.js';

import EndpointBuilder from '@barchart/common-js/api/http/builders/EndpointBuilder.js';
import Gateway from '@barchart/common-js/api/http/Gateway.js';
import ProtocolType from '@barchart/common-js/api/http/definitions/ProtocolType.js';
import ResponseInterceptor from '@barchart/common-js/api/http/interceptors/ResponseInterceptor.js';
import VerbType from '@barchart/common-js/api/http/definitions/VerbType.js';

import Configuration from '../common/Configuration.js';

const DEFAULT_REFRESH_INTERVAL_MILLISECONDS = 5 * 60 * 1000;

/**
 * Generates and caches a signed token (using a delegate). The cached token
 * is refreshed periodically. An instance of this class is required by
 * the {@link AdapterBase} implementations.
 *
 * @public
 * @exported
 * @param {Callbacks.JwtTokenGenerator} tokenGenerator - An anonymous function which returns a signed JWT.
 * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A null or undefined value means the token is not cached.
 */
export default class JwtProvider extends Disposable {
	#tokenGenerator;

	#tokenPromise;

	#refreshTimestamp;
	#refreshPending;

	#refreshInterval;
	#refreshJitter;

	#scheduler;

	constructor(tokenGenerator, refreshInterval) {
		super();

		assert.argumentIsRequired(tokenGenerator, 'tokenGenerator', Function);
		assert.argumentIsOptional(refreshInterval, 'refreshInterval', Number);

		this.#tokenGenerator = tokenGenerator;

		this.#tokenPromise = null;

		this.#refreshTimestamp = null;
		this.#refreshPending = false;

		if (is.number(refreshInterval)) {
			this.#refreshInterval = Math.max(refreshInterval || 0, 0);
			this.#refreshJitter = random.range(0, Math.floor(this.#refreshInterval / 10));
		} else {
			this.#refreshInterval = null;
			this.#refreshJitter = null;
		}

		this.#scheduler = new Scheduler();
	}

	/**
	 * Reads the current token, refreshing if necessary.
	 *
	 * @public
	 * @async
	 * @returns {Promise<String>}
	 */
	async getToken() {
		if (this.#refreshPending && this.#tokenPromise) {
			return this.#tokenPromise;
		}

		if (this.#tokenPromise === null || this.#refreshInterval === null || (this.#refreshInterval > 0 && getTime() > (this.#refreshTimestamp + this.#refreshInterval + this.#refreshJitter))) {
			this.#refreshPending = true;

			this.#tokenPromise = (async () => {
				try {
					const token = await this.#scheduler.backoff(() => this.#tokenGenerator(), 100, 'Read JWT', 3);

					this.#refreshTimestamp = getTime();

					return token;
				} catch (e) {
					this.#tokenPromise = null;

					this.#refreshTimestamp = null;

					throw e;
				} finally {
					this.#refreshPending = false;
				}
			})();
		}

		return this.#tokenPromise;
	}

	/**
	 * A factory for {@link JwtProvider} which is an alternative to the constructor.
	 *
	 * @public
	 * @static
	 * @param {Callbacks.JwtTokenGenerator} tokenGenerator - An anonymous function which returns a signed JWT.
	 * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A zero value means the token should never be refreshed. A null or undefined value means the token is not cached.
	 * @returns {JwtProvider}
	 */
	static fromTokenGenerator(tokenGenerator, refreshInterval) {
		return new JwtProvider(tokenGenerator, refreshInterval);
	}

	/**
	 * Builds a {@link JwtProvider} which will generate tokens impersonating the specified
	 * user. These tokens will only work in the "test" environment.
	 *
	 * Recall, the "test" environment is not "secure" -- any data saved here can be accessed
	 * by anyone (using this feature). Furthermore, data is periodically purged from the
	 * test environment.
	 *
	 * @public
	 * @static
	 * @param {String} userId - The identifier of the user to impersonate.
	 * @param {String} contextId - The context identifier of the user to impersonate.
	 * @param {String} alertSystem - The domain of the user who will be impersonated.
	 * @param {String=} permissions - The desired permission level.
	 * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A null or undefined value means the token is not cached.
	 * @returns {JwtProvider}
	 */
	static forDemo(userId, contextId, alertSystem, permissions, refreshInterval) {
		return JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, 'demo', userId, contextId, alertSystem, permissions, refreshInterval);
	}

	/**
	 * Builds a {@link JwtProvider} which will generate tokens impersonating the specified
	 * user. The "development" environment is for Barchart use only and access is restricted
	 * to Barchart's internal network.
	 *
	 * @public
	 * @static
	 * @param {String} userId - The user identifier to impersonate.
	 * @param {String} contextId - The context identifier of the user to impersonate.
	 * @param {String} alertSystem - The domain of the user who will be impersonated.
	 * @param {String=} permissions - The desired permission level.
	 * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A null or undefined value means the token is not cached.
	 * @returns {JwtProvider}
	 */
	static forDevelopment(userId, contextId, alertSystem, permissions, refreshInterval) {
		return JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, 'dev', userId, contextId, alertSystem, permissions, refreshInterval);
	}

	/**
	 * Builds a {@link JwtProvider} which will generate tokens impersonating the specified
	 * user. The "admin" environment is for Barchart use only and access is restricted
	 * to Barchart's internal network.
	 *
	 * @public
	 * @static
	 * @param {String} userId - The user identifier to impersonate.
	 * @param {String} contextId - The context identifier of the user to impersonate.
	 * @param {String} alertSystem - The domain of the user who will be impersonated.
	 * @param {String=} permissions - The desired permission level.
	 * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A null or undefined value means the token is not cached.
	 * @returns {JwtProvider}
	 */
	static forAdmin(userId, contextId, alertSystem, permissions, refreshInterval) {
		return JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, 'admin', userId, contextId, alertSystem, permissions, refreshInterval);
	}

	static forEnvironment(environment, userId, contextId, alertSystem, permissions, refreshInterval) {
		return JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, environment, userId, contextId, alertSystem, permissions, refreshInterval);
	}

	_onDispose() {
		this.#scheduler.dispose();
		this.#scheduler = null;
	}

	static #getJwtProviderForImpersonation(host, environment, userId, contextId, alertSystem, permissions, refreshInterval) {
		assert.argumentIsRequired(host, 'host', String);
		assert.argumentIsRequired(environment, 'environment', String);
		assert.argumentIsRequired(userId, 'userId', String);
		assert.argumentIsRequired(contextId, 'contextId', String);
		assert.argumentIsRequired(alertSystem, 'alertSystem', String);
		assert.argumentIsOptional(permissions, 'permissions', String);
		assert.argumentIsOptional(refreshInterval, 'refreshInterval', Number);

		const tokenEndpoint = EndpointBuilder.for('generate-impersonation-jwt-for-test', 'generate JWT for test environment')
			.withVerb(VerbType.POST)
			.withProtocol(ProtocolType.HTTPS)
			.withHost(host)
			.withPathBuilder((pb) =>
				pb.withLiteralParameter('version', 'v1')
					.withLiteralParameter('tokens', 'tokens')
					.withLiteralParameter('impersonate', 'impersonate')
					.withLiteralParameter('service', 'alerts')
					.withLiteralParameter('environment', environment)
			)
			.withQueryBuilder((qb) => {
				qb.withLiteralParameter('expirationInMinutes', 'expirationInMinutes', '60');
			})
			.withBody()
			.withResponseInterceptor(ResponseInterceptor.DATA)
			.endpoint;

		const payload = { };

		payload.userId = userId;
		payload.user_id = userId;
		payload.contextId = contextId;
		payload.alert_system = alertSystem;

		if (permissions) {
			payload.permissions = permissions;
		}

		return new JwtProvider(() => Gateway.invoke(tokenEndpoint, payload), refreshInterval || DEFAULT_REFRESH_INTERVAL_MILLISECONDS);
	}

	toString() {
		return '[JwtProvider]';
	}
}

function getTime() {
	return (new Date()).getTime();
}
