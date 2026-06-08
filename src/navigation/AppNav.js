import {ActivityIndicator, View, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';

// navigation stacks
import AppStack from './AppStack';
import AuthStack from './AuthStack';

// context imported here
import {useAuth} from '../context/AuthContext';

const AppNav = () => {
  const {isLoading, accessToken} = useAuth();

  if (isLoading) {
    return (
      <View style={styles.activityIndicatorView}>
        <ActivityIndicator size="large" color="#CCCCCC" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {accessToken ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  activityIndicatorView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
});

export default AppNav;
