import {Dimensions, StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  backgroundImgContainer: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  imageView: {
    height: 'auto',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoWrapper: {
    paddingTop: 20,
    alignItems: 'center',
  },
  logoStyle: {
    height: 120,
    width: 200,
    resizeMode: 'contain',
  },
  titleText: {
    fontSize: 26,
    textTransform: 'capitalize',
    fontWeight: 'bold',
    color: '#FFFFFF',
    alignSelf: 'center',
  },
  inputFieldStyle: {
    height: 55,
    borderWidth: 1.5,
    borderColor: '#47271c',
    borderRadius: 5,
    marginVertical: 10,
    color: '#fff',
    fontSize: 18,
    paddingLeft: 20,
    marginHorizontal: 12,
    backgroundColor: '#1a1b1b',
  },
  linkText: {
    color: '#D3D3D3',
    textDecorationLine: 'underline',
    textDecorationColor: '#D3D3D3',
    fontSize: 16,
    textTransform: 'capitalize',
    alignSelf: 'center',
    padding: 12,
  },
  errorText: {
    color: '#FF0000',
    paddingLeft: 15,
    fontSize: 16,
    fontWeight: '500',
  },
  loginBtn: {
    backgroundColor: '#0D6EFD',
    height: 60,
    width: '100%',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 10,
  },
  actionBtnTxt: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
    textTransform: 'capitalize',
    alignSelf: 'center',
  },
  informationText: {
    color: '#FFFFFF',
    fontWeight: '500',
    alignSelf: 'center',
    marginBottom: 15,
  },
  resetText: {
    color: '#FFFFFF',
    fontSize: 20,
    alignSelf: 'center',
  },
  actionView: {
    marginHorizontal: 12,
    marginVertical: 10,
  },
});
