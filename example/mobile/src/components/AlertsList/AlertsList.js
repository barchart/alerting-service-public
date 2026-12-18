import { List } from 'react-native-paper';
import React from 'react';
import { useDispatch } from 'react-redux';

import { getManager } from '../../utils/AlertManager';
import { setAlerts } from '../../redux/actions/alerts';

const AlertsList = ({ alerts }) => {
	const dispatch = useDispatch();

	const handleStart = async (alert) => {
		const manager = getManager();

		if (!manager) {
			return;
		}

		try {
			if (alert.alert_state === 'Triggered' || alert.alert_state === 'Inactive') {
				// eslint-disable-next-line camelcase
				await manager.enableAlert({ alert_id: `${alert.alert_id}` });
			} else if (alert.alert_state === 'Active') {
				// eslint-disable-next-line camelcase
				await manager.disableAlert({ alert_id: `${alert.alert_id}` });
			}

			// eslint-disable-next-line camelcase
			const updated = await manager.retrieveAlerts({ user_id: alert.user_id, alert_system: alert.alert_system });

			dispatch(setAlerts(updated));
		} catch {
			console.warn('Unable to update alert status.');
		}
	};

	return alerts.map((alert) => {
		return (<List.Item
			key={alert.alert_id}
			title={alert.name}
			description={`${alert.alert_id} - ${alert.alert_state}`}
			onPress={() => handleStart(alert)}
		/>);
	});
};

export default AlertsList;
