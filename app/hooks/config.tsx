import {
  NotificationOption,
  RationaleObject,
} from 'react-native-permissions';
export const notificationOptions: NotificationOption[] = [
  'badge',
  'sound',
  'providesAppSettings',
  'alert',
];

export const dialogConfig: RationaleObject = {
  title: 'App would like to send notification',
  message: 'Stay up to date with notification',
  buttonPositive: 'Open',
  buttonNegative: 'Cancel',
};