import process from 'node:process';
import { setTimeout as wait } from 'node:timers/promises';

import AlertManager from '../../lib/AlertManager.js';

import AdapterForHttp from '../../lib/adapters/AdapterForHttp.js';
import AdapterForSocketIo from '../../lib/adapters/AdapterForSocketIo.js';

import JwtProvider from '../../lib/security/JwtProvider.js';
import getJwtGenerator from '../../lib/security/demo/getJwtGenerator.js';

import LoggerFactory from '../../lib/logging/LoggerFactory.js';
import CustomLoggingProvider from './logging/CustomLoggingProvider.js';

LoggerFactory.configure(new CustomLoggingProvider());

const logger = LoggerFactory.getLogger('@barchart/example6');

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
	logger.error('The user_id argument must be specified. Example: "node example6.js --user_id=me"');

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
	logger.error('The port argument must be an integer. Example: "node example6.js --user_id=me --host=localhost --port=8888"');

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
		logger.info(`Example: Subscribing to templates (creation, deletion, and mutation)`);

		const query = { user_id, alert_system };

		const handleTemplateChanged = (template) => {
			logger.info(`Example: Template changed [ ${template.template_id} ]`);
		};

		const handleTemplateDeleted = (template) => {
			logger.info(`Example: Template deleted [ ${template.template_id} ]`);
		};

		const handleTemplateCreated = (template) => {
			logger.info(`Example: Template created [ ${template.template_id} ]`);
		};

		const subscription = alertManager.subscribeTemplates(query, handleTemplateChanged, handleTemplateDeleted, handleTemplateCreated);

		logger.info(`Example: Subscribed to templates (creation, deletion, and mutation)`);
		logger.info(`Example: Subscription established, the "change" callback will be notified of any existing templates`);

		await wait(3000);

		logger.info(`Example: Creating a new template, the "created" callback will be notified`);

		const template = {
			user_id,
			alert_system,
			name: 'New Template for Subscribe Demo',
			conditions: [
				{
					property: {
						property_id: 1
					},
					operator: {
						operand: '100',
						operand_display: '100',
						operand_format: '100.00',
						operator_id: 2
					}
				}
			]
		};
		const created = await alertManager.createTemplate(template);

		logger.info(`Example: Updating the template, the "updated" callback will be notified`);

		const updated = await alertManager.updateTemplate({
			template_id: created.template_id,
			name: 'Updated name for Subscribe Demo',
			description: 'Updated description for Subscribe Demo'
		});

		logger.info(`Example: Deleting the template, the "deleted" callback will be notified`);

		await alertManager.deleteTemplate({ template_id: updated.template_id });

		logger.info(`Example: Waiting a few moments for callbacks to be invoked and disposing the subscription to templates`);

		await wait(3000);

		subscription.dispose();
	} catch {
		logger.warn(`Example: Failed to connect to the Barchart Alerting Service`);
	} finally {
		logger.info(`Example: Disposing AlertManager`);

		alertManager.dispose();
	}
}

main();
