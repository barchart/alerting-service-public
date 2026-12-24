import metadata from '../package.json' with { type: 'json' };

import AdapterBase from './adapters/AdapterBase.js';
import AdapterForHttp from './adapters/AdapterForHttp.js';
import AdapterForSocketIo from './adapters/AdapterForSocketIo.js';
import AlertManager from './AlertManager.js';

import AlertBuilder from './builder/builders/AlertBuilder.js';
import ConditionBuilder from './builder/builders/ConditionBuilder.js';
import ModifierBuilder from './builder/builders/ModifierBuilder.js';
import OperatorBuilder from './builder/builders/OperatorBuilder.js';
import PropertyBuilder from './builder/builders/PropertyBuilder.js';
import PublisherBuilder from './builder/builders/PublisherBuilder.js';
import ScheduleBuilder from './builder/builders/ScheduleBuilder.js';

import Alert from './builder/data/Alert.js';
import Condition from './builder/data/Condition.js';
import Modifier from './builder/data/Modifier.js';
import Operator from './builder/data/Operator.js';
import Property from './builder/data/Property.js';
import Publisher from './builder/data/Publisher.js';
import Schedule from './builder/data/Schedule.js';

import Configuration from './common/Configuration.js';

import Logger from './logging/Logger.js';
import LoggerFactory from './logging/LoggerFactory.js';
import LoggerProvider from './logging/LoggerProvider.js';

import JwtPayload from './security/JwtPayload.js';
import JwtProvider from './security/JwtProvider.js';
import getJwtGenerator from './security/demo/getJwtGenerator.js';

const version = metadata.version;

export { AdapterBase, AdapterForHttp, AdapterForSocketIo, AlertManager, AlertBuilder, ConditionBuilder, ModifierBuilder, OperatorBuilder, PropertyBuilder, PublisherBuilder, ScheduleBuilder, Alert, Condition, Modifier, Operator, Property, Publisher, Schedule, Configuration, Logger, LoggerFactory, LoggerProvider, JwtPayload, JwtProvider, getJwtGenerator, version };
