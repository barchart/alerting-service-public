import assert from '@barchart/common-js/lang/assert';
import axios from 'axios';
import DeviceInfo from 'react-native-device-info';

import { getInstanceIdAndroid } from './notifications';
import { getPushToken } from './asyncStore';
import { Platform } from 'react-native';

export default class PushNotificationProvider {
	async registerDevice(userId, system) {
		assert.argumentIsRequired(userId, 'userId', String);
		assert.argumentIsRequired(system, 'system', String);

		const token = await getPushToken();

		if (!token) {
			return setTimeout(() => this.registerDevice(), 500);
		}

		const query = {
			user: {
				id: userId,
				context: 'barchart'
			},
			provider: 'barchart',
			development: true
		};

		const bundleId = DeviceInfo.getBundleId();

		if (Platform.OS === 'ios') {
			query.apns = {
				device: token,
				bundle: bundleId
			};
		}

		if (Platform.OS === 'android') {
			const iid = await getInstanceIdAndroid();

			query.fcm = {
				token: token,
				package: bundleId,
				iid: iid
			};

			query.provider = 'barchart.test.com';
		}

		return this.#sendRegisterRequest(query);
	}

	async #sendRegisterRequest(query) {
		const jwtToken = await this.#generateJwt(query.user.id, query.user.context);
		const config = {
			headers: { 'Authorization': `Bearer ${jwtToken}` }
		};

		try {
			await axios.post('https://push-notifications-stage.aws.barchart.com/v2/register', query, config);

			console.debug('Device registered.');
		} catch {
			console.error('Unable to register device.');
		}
	}

	async #generateJwt(userId, contextId) {
		const response = await axios.post('https://jwt-public-stage.aws.barchart.com/v1/tokens/impersonate/ens/stage', {
			userId: userId,
			contextId: contextId
		});

		return response.data;
	}
}
