import process from 'node:process';

import AlertManager from '../../lib/AlertManager.js';

import AdapterForHttp from '../../lib/adapters/AdapterForHttp.js';
import AdapterForSocketIo from '../../lib/adapters/AdapterForSocketIo.js';

import JwtProvider from '../../lib/security/JwtProvider.js';
import getJwtGenerator from '../../lib/security/demo/getJwtGenerator.js';

import LoggerFactory from '../../lib/logging/LoggerFactory.js';
import CustomLoggingProvider from './logging/CustomLoggingProvider.js';

LoggerFactory.configure(new CustomLoggingProvider());

const logger = LoggerFactory.getLogger('@barchart/example4');

logger.info(`Example: Node.js example script started, using SDK version [ ${AlertManager.version} ]`);

let alertManager = null;

process.on('SIGINT', () => {
	logger.info('Example: Processing SIGINT');

	if (alertManager !== null) {
		alertManager.dispose();
	}

	logger.info('Example: Node.js example script ending');

	process.exit();
});

process.on('unhandledRejection', (error) => {
	logger.error('Unhandled Promise Rejection', error);
});

process.on('uncaughtException', (error) => {
	logger.error('Unhandled Error', error);
});

function getParameterValue(name) {
	let value = null;

	for (let i = 0; i < process.argv.length; i++) {
		const matches = process.argv[i].match(/^--(\S+)[=\s]+(\S+)$/);

		if (matches !== null && matches[1] === name) {
			value = matches[2];
		}

		if (value !== null) {
			break;
		}
	}

	return value;
}

const user_id = getParameterValue('user_id');
const alert_system = getParameterValue('alert_system') || 'barchart.com';

if (!user_id) {
	logger.error('The user_id argument must be specified. Example: "node example4.js --user_id=me"');

	process.exit();
}

const mode = getParameterValue('mode') || 'socket.io';

let adapterClazz;
let adapterDescription;

if (mode === 'http') {
	adapterClazz = AdapterForHttp;
	adapterDescription = 'HTTP';
} else {
	adapterClazz = AdapterForSocketIo;
	adapterDescription = 'Socket.IO';
}

let host = getParameterValue('host') || 'alerts-management-demo.barchart.com';
let port = getParameterValue('port') || 443;

try {
	port = parseInt(port);
} catch (e) {
	logger.error('The port argument must be an integer. Example: "node example4.js --user_id=me --host=localhost --port=8888"');

	process.exit();
}

let secure = port === 443;

logger.info(`Example: Creating AlertManager for [ ${host}:${port} ] using [ ${adapterDescription} ] mode`);

alertManager = new AlertManager(host, port, secure, adapterClazz);

logger.info(`Example: Configuring JWT generator to impersonate [ ${user_id}@${alert_system} ]`);

const jwtGenerator = getJwtGenerator(user_id, alert_system);
const jwtProvider = new JwtProvider(jwtGenerator, 60000, 'dev');

logger.info(`Example: Connecting to the Barchart Alerting Service`);

async function main() {
	try {
		await alertManager.connect(jwtProvider);

		logger.info(`Example: Connected to the Barchart Alerting Service`);

		logger.info(`Example: Updating template ordering`);

		const templates = [];

		templates.push({ template_id: '31571e63-d62d-4a1e-8254-f0113bde6b81', sort_order: 77777 });
		templates.push({ template_id: '5eb20f77-a69d-4b10-9c45-b0b81fc0c6f2', sort_order: 88888 });

		try {
			const updated = await alertManager.updateTemplateOrder(templates);

			logger.info(`Example: Updated template ordering`);
			logger.info(JSON.stringify(updated, null, 2));
		} catch (e) {
			logger.warn(`Example: Failed to update template ordering`);
			logger.error(e);

			throw e;
		}
	} catch {
		logger.warn(`Example: Failed to connect to the Barchart Alerting Service`);
	} finally {
		logger.info(`Example: Disposing AlertManager`);

		alertManager.dispose();
	}
}

main();
