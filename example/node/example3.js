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

const logger = LoggerFactory.getLogger('@barchart/example3');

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
    logger.error('The user_id argument must be specified. Example: "node example3.js --user_id=me"');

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

const THRESHOLD = 7000;

try {
    port = parseInt(port);
} catch (e) {
    logger.error('The port argument must be an integer. Example: "node example3.js --user_id=me --host=localhost --port=8888"');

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
        logger.info(`Example: Retrieving a list of templates for [ ${user_id}@${alert_system} ]`);

        const query = { user_id, alert_system };
        const templates = await perform(() => alertManager.retrieveTemplates(query), 'retrieve templates');

        logger.info(`Example: Retrieved templates [ ${templates.length} ] for [ ${user_id}@${alert_system} ]`);
        logger.info(`Example: Creating new template for [ ${user_id}@${alert_system} ]`);

        const template = {
            user_id,
            alert_system,
            name: 'Temporary template',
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
        const createdTemplate = await perform(() => alertManager.createTemplate(template), 'create template');

        logger.info(`Example: Created template for [ ${user_id}@${alert_system} ]`);
        logger.info(JSON.stringify(createdTemplate, null, 2));

        await wait(THRESHOLD);

        logger.info(`Example: Updating an existing template for [ ${user_id}@${alert_system} ]`);

        const update = {
            template_id: createdTemplate.template_id,
            name: 'New Name',
            description: 'New Description',
            use_as_default: true,
            sort_order: 999
        };
        const updatedTemplate = await perform(() => alertManager.updateTemplate(update), 'update template');

        logger.info(`Example: Updated template for [ ${user_id}@${alert_system} ]`);
        logger.info(JSON.stringify(updatedTemplate, null, 2));

        await wait(THRESHOLD);

        logger.info(`Example: Creating new alert from template for [ ${user_id}@${alert_system} ]`);

        const alert = AlertManager.createAlertFromTemplate(updatedTemplate, 'AAPL');
        const createdAlert = await perform(() => alertManager.createAlert(alert), 'create an alert from template');

        logger.info(`Example: Created alert from template for [ ${user_id}@${alert_system} ]`);
        logger.info(JSON.stringify(createdAlert, null, 2));

        await wait(THRESHOLD);

        logger.info(`Example: Deleting an alert for [ ${user_id}@${alert_system} ]`);

        const deletedAlert = await perform(() => alertManager.deleteAlert(createdAlert), 'delete alert');

        logger.info(`Example: Deleted alert [ ${deletedAlert.alert_id} ] for [ ${user_id}@${alert_system} ]`);

        await wait(THRESHOLD);

        logger.info(`Example: Deleting template for [ ${user_id}@${alert_system} ]`);

        const deletedTemplate = await perform(() => alertManager.deleteTemplate(updatedTemplate), 'delete template');

        logger.info(`Example: Deleted template [ ${deletedTemplate.template_id} ] for [ ${user_id}@${alert_system} ]`);
    } catch {
        logger.warn(`Example: Failed to connect to the Barchart Alerting Service`);
    } finally {
        logger.info(`Example: Disposing AlertManager`);

        alertManager.dispose();
    }
}

async function perform(action, description) {
    try {
        return await action();
    } catch (e) {
        logger.warn(`Example: Failed to ${description} for [ ${user_id}@${alert_system} ]`);
        logger.error(e);

        throw e;
    }
}

main();
