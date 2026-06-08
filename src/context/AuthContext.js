import {
  useEffect,
  useReducer,
  useState,
  createContext,
  useContext,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {InitialState} from '../reducer/InitialState';
import {Reducer} from '../reducer/reducer';

// context created here
export const AuthContext = createContext();

const AuthProvider = ({children}) => {
  const [state, dispatch] = useReducer(Reducer, InitialState);
  const [isLoading, setIsLoading] = useState(false);
  const [accessToken, setAccessToken] = useState(null);

  const logIn = ({token, userInfo}) => {
    setIsLoading(true);
    setAccessToken(token);
    AsyncStorage.setItem('token', token);
    AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
    setIsLoading(false);
  };

  const logOut = async () => {
    setIsLoading(true);
    setAccessToken(null);
    AsyncStorage.removeItem('token');
    AsyncStorage.removeItem('userInfo');
    setIsLoading(false);
  };

  const isLoggedIn = async () => {
    try {
      setIsLoading(true);
      let user = await AsyncStorage.getItem('token');
      setAccessToken(user);
      setIsLoading(false);
    } catch (e) {
      Alert.alert(`OOPS! ☹️`, e);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider
      value={{logIn, logOut, isLoading, accessToken, setIsLoading}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error('Cannot access authContext outside AuthContextProvider');
  }
  return auth;
};
