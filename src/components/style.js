import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Below are the ListItem Comp styles
  actionBtnView: {
    width: '48%',
    height: '34%',
    padding: 8,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    borderRadius: 10,
    marginVertical: 5,
    backgroundColor: '#0B5ED7',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 4,
  },
  actionTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginLeft: 4,
  },

  // Below are the ModalComponent styles
  modalViewContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
  },
  modalView: {
    height: '80%',
    width: '80%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 30,
    paddingVertical: 20,
  },
  closeBtnStyle: {
    height: '10%',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    paddingRight: 15,
  },
  profileView: {
    height: '12%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImg: {
    backgroundColor: '#fff',
    height: 60,
    width: 60,
    borderRadius: 50,
    objectFit: 'contain',
  },
  profileName: { color: '#fff', marginVertical: 5 },
  appNameView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appNameStyle: {
    color: '#FFFFFF',
    letterSpacing: 1,
    marginLeft: 3,
    fontSize: 15,
  },
  qrCodeView: {
    height: '55%',
    width: '100%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  subTitleText: {
    color: '#fff',
    fontSize: 14,
  },
  scanMeImg: { height: 50, width: 150 },
  shareView: {
    height: '10%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteText: { color: 'red', fontWeight: 'bold' },
  informationText: {
    color: '#fff',
  },
  informationTextView: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  // Below are the NotificationItem Component styles
  notificationView: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    padding: 0,
    marginVertical: 10,
    flexDirection: 'row',
  },

  dollarIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
  },
  // Below are the Logout sheet Comp
  logoutBtn: {
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutBtnText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  // Below are the Menu sheet Comp
  menuItemBtn: {
    padding: 10,
    marginLeft: 10,
  },
  menuItemText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  background: {
    backgroundColor: '#36454F',
  },
  indicator: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  // view modal styles
  completeCenteredview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationmodalView: {
    margin: 20,
    backgroundColor: 'black',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 100,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '87%',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    width: '100%',
    borderRadius: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: '50%',
    padding: '6%',
  },
  button: {
    borderRadius: 5,
    padding: 10,
    elevation: 2,
    marginRight: '10%',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    padding: 10,
  },
  addButton: {
    backgroundColor: '#fc561e',
    padding: 13,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inputClicked: {
    borderColor: 'blue',
  },
  inputNotClicked: {
    borderColor: 'orange',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    fontSize: 16,
  },
  swipeAbleBtnView: {
    height: '92%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  iconBtnView: {
    height: '85%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  sendCloseBtn: {
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },


  notificationMessageView: {
    flex: 5,
    height: '100%',
    overflow: 'hidden',
    padding: 5,
  },

  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    overflow: 'hidden',

  },

  notificationText: {
    color: '#FFFFFF',
    fontSize: 18,
    marginVertical: 5,
    fontWeight: 'bold',
  },

  primaryView: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  subTitle: {
    flex: 1,
    color: '#D3D3D3',
    fontSize: 15,
    paddingHorizontal: 5,
  },

  /////

  popupRequestheading:{
    color: "#808080", textAlign: "center", fontSize: 18, fontWeight: "bold"
  },
  popupRequestDeatils:{
    justifyContent: "center", alignItems: "flex-start", padding: 30
  },
  popupRequestwrapper:{
    marginVertical: "5%", width: "100%", flexDirection: "row"
  },
  bookingReqwrapper:{
    marginVertical: "2%", width: "100%", flexDirection: "row"
  },
  popupRequestleftcontenttext:{
    color: "#fc561e"
  },
  popupRequestleftcontent:{
    textAlign: "left", width: "40%" 
  },
  popupRequestrightcontent:{
    width: "60%"
  },
  popupRequestrightcontenttext:{
    color: "white"
  }
});

export default styles;
