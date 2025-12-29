/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useEffect } from 'react';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useMessaging } from './app/hooks/useMessaging';
import { NotificationProvider } from './app/contexts/NotificationContext';
import { NotificationToast } from './app/components/NotificationToast';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const { fcnToken } = useMessaging();

  useEffect(() => {
    const sendTokenToServer = async () => {
      if (!fcnToken) return;

      try {
        const response = await fetch('http://172.18.105.213:3000/register-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token: fcnToken,
          }),
        });

        if (response.ok) {
          console.log('Token sent successfully to server');
        } else {
          console.error('Failed to send token:', response.status);
        }
      } catch (error) {
        console.error('Error sending token to server:', error);
      }
    };

    sendTokenToServer();
  }, [fcnToken]);

  return (
    <NotificationProvider>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <View style={styles.container}>
          <Text>FCM Token : {fcnToken}</Text>
          <NotificationToast />
        </View>
      </SafeAreaProvider>
    </NotificationProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
});

export default App;
