import {useState, useMemo} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import IonIcons from 'react-native-vector-icons/Ionicons';
import TextInputField from '../../components/TextInput';
import {postForgotPwd} from '../../services/authSvc';
import validator from '../../utils/Validator';
import AppLogo from '../../assets/images/applogo.png';
import BackgroundImage from '../../assets/images/dj_background.png';
import {styles} from './styles';

const ForgotPassword = ({navigation}) => {
  const [isDirty, setIsDirty] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [apiError, setApiError] = useState('');

  const errors = useMemo(() => {
    if (!isDirty) {
      return {};
    }
    setApiError('');
    return validator({email});
  }, [email, isDirty]);

  const handleReset = async () => {
    setIsDirty(true);
    setApiError('');
    if (Object.keys(validator({email}))?.length) {
      return;
    }

    try {
      setIsLoading(true);
      const res = await postForgotPwd({email});
      if (res?.data) {
        Alert.alert(
          'Email Sent Successfully!',
          'Reset password link has been sent to your email, Please check your email',
          [{text: 'OK', onPress: () => navigation.navigate('LogIn')}],
        );
      } else {
        setApiError('Username is Incorrect');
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
      <View style={styles.logoWrapper}>
        <IonIcons name="lock-closed-outline" size={35} color="#FFFFFF" />
        <Image
          source={AppLogo}
          alt="No Song Requests.com logo"
          style={[styles.logoStyle]}
        />
      </View>
      <Text style={[styles.titleText, {fontSize: 30, letterSpacing: 1}]}>
        forgot password?
      </Text>
      <Text style={styles.informationText}>
        You can reset your password here.
      </Text>
      <TextInputField
        style={styles.inputFieldStyle}
        inputMode="email"
        keyboardType="email-address"
        placeholder="Phone or Email or Username"
        placeholderTextColor="#6c757d"
        maxLength={25}
        name="email"
        multiline={false}
        hidden={false}
        onChangeText={setEmail}
      />
      {(errors?.email || apiError) && (
        <Text
          style={[styles.errorText, {alignSelf: apiError ? 'center' : 'auto'}]}>
          {errors.email || apiError}
        </Text>
      )}
      <View style={styles.actionView}>
        <TouchableOpacity
          style={[styles.loginBtn, {marginTop: 20}]}
          onPress={handleReset}>
          {!isLoading ? (
            <Text style={[styles.actionBtnTxt, {letterSpacing: 0.5}]}>
              reset password
            </Text>
          ) : (
            <ActivityIndicator color={'#FFFFFF'} size={30} />
          )}
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default ForgotPassword;
