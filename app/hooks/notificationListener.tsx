import messaging from '@react-native-firebase/messaging';
import { getGlobalShowNotification } from '../contexts/NotificationContext';

export const notificationListeners = () => {
  // Quit/Background Notification
  messaging().setBackgroundMessageHandler(async data => {
    console.debug('Received quit/background app notification', data);
    // Handle background related things from here
  });

  const unsubscribeOnMessage = messaging().onMessage(async data => {
    console.debug('Received foreground app notification', data);
    const { title, body } = data?.notification as any;
    
    // Show custom toast notification instead of Alert
    const showNotification = getGlobalShowNotification();
    if (showNotification) {
      showNotification({
        title: title || 'Notification',
        body: body || '',
        data: data?.data,
      });
    }
    // Handle foreground related things from here
  });

  // Background Notification
  messaging().onNotificationOpenedApp(async data => {
    console.debug('Open App from background state', data);
  });

  messaging()
    .getInitialNotification()
    .then(async data => {
      console.debug('Open App from closed state', data);
    });

  return () => {
    unsubscribeOnMessage();
  };
};