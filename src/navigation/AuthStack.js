import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthScreens } from '../utils/AuthScreens';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator>
      {AuthScreens.map(item => (
        <Stack.Screen
          key={item.id}
          name={item.name}
          component={item.component}
          options={{
            headerShown: false,
          }}
        />
      ))}
    </Stack.Navigator>
  );
};

export default AuthStack;
