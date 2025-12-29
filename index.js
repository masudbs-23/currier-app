/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { notificationListeners } from './app/hooks/notificationListener';
notificationListeners();

AppRegistry.registerComponent(appName, () => App);
