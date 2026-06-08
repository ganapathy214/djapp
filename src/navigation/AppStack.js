import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppScreens } from '../utils/AppScreens';

const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator>
      {AppScreens.map(item => (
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

export default AppStack;
