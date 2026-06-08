import { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Alert } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SplashScreen from 'react-native-splash-screen';
import AuthProvider from './src/context/AuthContext';
import AppNav from './src/navigation/AppNav';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { checkNotifications, openSettings } from 'react-native-permissions';


const App = () => {
  useEffect(() => {
    SplashScreen.hide();
  }, []);


  useEffect(() => {
    getPermission()
  }, [])


  const getPermission = async () => {
    const PermissionStatus = await checkNotifications()
      .then(({ status, settings }) => {
        return status;
      })
      .catch(err => console.log('permission request error', err));

    if (PermissionStatus === 'granted') {
      getToken();
    } else {
      Alert.alert(
        '🔔',
        'Allow DJAPP to continue sending you notifications?',
        [
          {
            text: 'Allow',
            onPress: () => {
              openSettings().catch(() => console.warn('cannot open settings'));
            },
          },
          {
            text: 'Dont allow',
            onPress: () => console.log('Cancel Pressed'),
            style: 'cancel',
          },
        ],
        {
          titleStyle: {
            textAlign: 'center',

          },
        }
      );


    }
    console.log('PermissionStatus ', PermissionStatus);
  };


  const getToken = async () => {
    console.log('getTokeen');
    let fcmToken = await AsyncStorage.getItem('fcmToken');
    await messaging().registerDeviceForRemoteMessages();
    fcmToken = await messaging()
      .getToken()
      .then((token) => {
        console.log('token', token);
        return token;
      });

    if (fcmToken) {
      await AsyncStorage.setItem('fcmToken', fcmToken); console.log();
    }
  };

  return (
    <GestureHandlerRootView style={styles.handlerView}>
      <SafeAreaView style={styles.safeView}>
        <AuthProvider>
          <AppNav />
        </AuthProvider>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  handlerView: {
    flex: 1,
  },
  safeView: {
    flex: 1,
    backgroundColor: '#000000',
  },
});

export default App;