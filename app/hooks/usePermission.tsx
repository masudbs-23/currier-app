import { Alert } from 'react-native';
import {
  checkNotifications,
  openSettings,
  requestNotifications,
} from 'react-native-permissions';

import { dialogConfig, notificationOptions } from './config';
import { errorHandler } from '../utils/functions/errorHandler';

export const usePermissions = () => {
  const userNotificationPermission = async () => {
    try {
      const { status: isGranted } = await checkNotifications();

      if (isGranted === 'granted') {
        return true;
      } else {
        const { status: reqGrant } = await requestNotifications(
          notificationOptions,
          dialogConfig,
        );

        if (reqGrant === 'granted') return true;

        if (reqGrant === 'blocked') {
          Alert.alert(
            dialogConfig.title,
            dialogConfig.message,
            [
              {
                text: dialogConfig.buttonNegative,
              },
              {
                text: dialogConfig.buttonPositive,
                onPress: () => openSettings('notifications'),
              },
            ],
          );
        }
      }
    } catch (error: any) {
      errorHandler(
        'usePermissions.tsx',
        'userNotificationPermission',
        error as Error,
      );
    }
  };

  return { userNotificationPermission };
};
