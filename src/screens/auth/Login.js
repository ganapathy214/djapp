import { useMemo, useState } from 'react';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../context/AuthContext';
import TextInputField from '../../components/TextInput';
import { postLogin } from '../../services/authSvc';
import validator from '../../utils/Validator';
import AppLogo from '../../assets/images/applogo.png';
import BackgroundImage from '../../assets/images/dj_background.png';
import { styles } from './styles';

const LogIn = ({ navigation }) => {
  const [user, setUser] = useState({ UserName: '', Pwd: '' });
  const [isDirty, setIsDirty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const { logIn } = useAuth();

  const handleChange = (val, name) => {
    setUser(prev => ({ ...prev, [name]: val }));
  };

  const errors = useMemo(() => {
    if (!isDirty) {
      return {};
    }
    setApiError('');
    return validator(user);
  }, [user, isDirty]);

  const handleSubmit = async () => {
    setIsDirty(true);
    setApiError('');
    if (Object.keys(validator(user))?.length) {
      return;
    }
    let fcmToken = await AsyncStorage.getItem('fcmToken');
    const body = {
      ...user,
      mobileId: fcmToken,
    };

    try {
      setIsLoading(true);
      const res = await postLogin(body);
      if (res?.data?.token) {
        console.log('login token console', res.data);
        logIn(res.data);
      } else {
        setApiError('Username or Password is Incorrect');
      }
    } catch (error) {
      console.error('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ImageBackground
      source={BackgroundImage}
      style={styles.backgroundImgContainer}>
      <View style={styles.imageView}>
        <Image
          source={AppLogo}
          alt="No Song Requests.com logo"
          style={styles.logoStyle}
        />
      </View>

      <Text style={[styles.titleText, { marginBottom: 15, marginTop: '15%' }]}>
        LOGIN
      </Text>
      <TextInputField
        style={styles.inputFieldStyle}
        inputMode="email"
        keyboardType="email-address"
        placeholder="Mobile Number or Email or Username"
        placeholderTextColor="#6c757d"
        maxLength={25}
        multiline={false}
        hidden={false}
        value={user.UserName}
        name="UserName"
        onChangeText={handleChange}
      />
      {errors?.UserName && (
        <Text style={styles.errorText}>{errors.UserName}</Text>
      )}
      <TextInputField
        style={styles.inputFieldStyle}
        inputMode="text"
        keyboardType="default"
        placeholder="Password"
        placeholderTextColor="#6c757d"
        maxLength={25}
        multiline={false}
        hidden={true}
        value={user.Pwd}
        name="Pwd"
        onChangeText={handleChange}
      />
      {(errors?.Pwd || apiError) && (
        <Text
          style={[styles.errorText, { alignSelf: apiError ? 'center' : 'auto' }]}>
          {errors.Pwd || apiError}
        </Text>
      )}

      <View style={styles.actionView}>
        <TouchableOpacity style={styles.loginBtn} onPress={handleSubmit}>
          {!isLoading ? (
            <Text style={[styles.actionBtnTxt, { letterSpacing: 1 }]}>login</Text>
          ) : (
            <ActivityIndicator color={'#FFFFFF'} size={30} />
          )}
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.linkText}>forgot password?</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

export default LogIn;
