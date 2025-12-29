import { useCallback, useEffect, useState } from 'react';
import messaging from '@react-native-firebase/messaging';
import { usePermissions } from './usePermission';
import { Platform } from 'react-native';
import { errorHandler } from '../utils/functions/errorHandler';


export const useMessaging = () => {
  const { userNotificationPermission } = usePermissions();
  const [fcnToken, setFcnToken] = useState<string | null>(null);

  const getTokens = useCallback(async () => {
    try {
      const hasPermission = await userNotificationPermission();
      if (!hasPermission) return null;

      Platform.OS === 'ios' &&
        (await messaging().registerDeviceForRemoteMessages());

      const token = await messaging().getToken();
      console.log('Token => ', token);
      setFcnToken(token);
    } catch (error: any) {
      setFcnToken(errorHandler('useMessaging.tax', 'getTokens', error as Error));
    }
  }, [userNotificationPermission]);

  useEffect(() => {
    !fcnToken && getTokens();
  }, [fcnToken, getTokens]);

  return {
    getTokens,
    fcnToken,
  };
};