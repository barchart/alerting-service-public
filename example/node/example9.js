import process from 'node:process';

import AlertManager from '../../lib/AlertManager.js';

import AdapterForHttp from '../../lib/adapters/AdapterForHttp.js';
import AdapterForSocketIo from '../../lib/adapters/AdapterForSocketIo.js';

import JwtProvider from '../../lib/security/JwtProvider.js';
import getJwtGenerator from '../../lib/security/demo/getJwtGenerator.js';

import LoggerFactory from '../../lib/logging/LoggerFactory.js';
import CustomLoggingProvider from './logging/CustomLoggingProvider.js';

//LoggerFactory.configureForConsole();
//LoggerFactory.configureForSilence();

LoggerFactory.configure(new CustomLoggingProvider());

const logger = LoggerFactory.getLogger('@barchart/example9');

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
const symbol = getParameterValue('symbol') || 'TSLA';

if (!user_id) {
	logger.error('The user_id argument must be specified. Example: "node example9.js --user_id=me --symbol=ESZ22"');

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
	logger.error('The port argument must be an integer. Example: "node example9.js --user_id=me --host=localhost --port=8888"');

	process.exit();
}

let secure = port === 443;

logger.info(`Example: Creating AlertManager for [ ${host}:${port} ] using [ ${adapterDescription} ] mode`);

alertManager = new AlertManager(host, port, secure, adapterClazz);

logger.info(`Example: Configuring JWT generator to impersonate [ ${user_id}@${alert_system} ]`);

const jwtGenerator = getJwtGenerator(user_id, alert_system);
const jwtProvider = new JwtProvider(jwtGenerator, 60000);

logger.info(`Example: Connecting to the Barchart Alerting Service`);

async function main() {
	try {
		await alertManager.connect(jwtProvider);

		logger.info(`Example: Connected to the Barchart Alerting Service`);

		try {
			logger.info(`Example: Downloading all properties`);

			const properties = await alertManager.getProperties();

			logger.info(`Example: Downloaded [ ${properties.length} ] properties`);
			logger.info(`Example: Filtering valid properties for symbol [ ${symbol} ] and target [ 1 ]`);

			const filteredProperties = await AlertManager.filterPropertiesForSymbol(properties, symbol, 1);

			logger.info(`Example: [ ${filteredProperties.length} ] of [ ${properties.length} ] properties are valid for [ ${symbol} ] and target [ 1 ]`);

			const payload = { user_id, alert_system };

			logger.info(`Example: Downloading all templates for user [ ${payload.user_id} ] [ ${payload.alert_system} ]`);

			const templates = await alertManager.retrieveTemplates(payload);

			logger.info(`Example: Downloaded [ ${templates.length} ] templates for user [ ${payload.user_id} ] [ ${payload.alert_system} ]`);
			logger.info(`Example: Filtering templates properties for symbol [ ${symbol} ]`);

			const filteredTemplates = await AlertManager.filterTemplatesForSymbol(templates, symbol, alert_system);

			logger.info(`Example: [ ${filteredTemplates.length} ] of [ ${templates.length} ] templates are valid for [ ${symbol} ]`);
		} catch (e) {
			logger.error('Example: An error occurred while running the script', e);
		}
	} catch {
		logger.warn(`Example: Failed to connect to the Barchart Alerting Service`);
	} finally {
		logger.info(`Example: Disposing AlertManager`);

		alertManager.dispose();
	}
}

main();
