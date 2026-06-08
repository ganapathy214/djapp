import { useEffect, useState } from 'react';
import { Modal, View, Text, Image, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FeatherIcons from 'react-native-vector-icons/Feather';
import QRCode from 'react-native-qrcode-svg';
import Share from 'react-native-share';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QRCodeLogo from '../assets/images/headphone.png';
import { shareOptions } from '../constants';
import styles from './style';
import moment from 'moment';
const ModalComponent = ({
  animationType,
  transparent,
  isModalVisible,
  setIsModalVisible,
  onRequestClose,
  setViewModalPopUp,
  apiResponseview,
  Modaldata,
  setApiResponseview,
  setModaldata
}) => {


  const [userInfo, setUserInfo] = useState({});

  const handleShare = async () => {
    const options = {
      url: shareOptions.shareURL,
      message: 'NoSongRequests.com',
    };

    await Share.open(options)
      .then(res => {
        console.log('share response', res);
      })
      .catch(error => {
        console.error('error', error);
      });
  };

  useEffect(() => {
    const getUserInfo = async () => {
      const info = JSON.parse(await AsyncStorage.getItem('userInfo'));
      setUserInfo(info);
    };
    getUserInfo();
  }, []);

  const dateOfBooking = apiResponseview["DATE OF BOOKING"];
  const formattedDate = moment().format('MMM D', dateOfBooking)

  return (
    <Modal
      animationType={animationType}
      transparent={transparent}
      visible={isModalVisible}
      onRequestClose={onRequestClose}>
      <View style={styles.modalViewContainer}>
        <View style={{
          paddingVertical: Modaldata === "Songview" ? '30%' : Modaldata === "Booking" ? "65%" : "80%",
          width: "80%",
          borderColor: '#ccc',
          borderWidth: 1,
          borderRadius: 30,
          paddingVertical: 20,
        }}>
          <View style={styles.closeBtnStyle}>
            <TouchableOpacity
              onPress={() => {
                setIsModalVisible(!isModalVisible);
                setViewModalPopUp(false);
                setApiResponseview([])
                setModaldata("")
              }}
              activeOpacity={0.8}>
              <Ionicons name="close-circle-outline" size={35} color="#CCCCCC" />
            </TouchableOpacity>
          </View>

          {
            Modaldata === "Songview" ?
              <>
                <View>
                  <Text style={styles.popupRequestheading}>Song Request</Text>
                </View>
                <View style={styles.popupRequestDeatils}>
                  <View style={styles.popupRequestwrapper}>
                    <View style={styles.popupRequestleftcontent}>
                      <Text style={styles.popupRequestleftcontenttext}>
                        {Object.keys(apiResponseview)[0]}
                      </Text>
                    </View>
                    <View style={styles.popupRequestrightcontent}>
                      <Text style={styles.popupRequestrightcontenttext}>
                        : {apiResponseview.ARTISTNAME}</Text>
                    </View>
                  </View>
                  <View style={styles.popupRequestwrapper}>
                    <View style={styles.popupRequestleftcontent}>
                      <Text style={styles.popupRequestleftcontenttext}>
                        {Object.keys(apiResponseview)[1]}
                      </Text>
                    </View>
                    <View style={styles.popupRequestrightcontent}>
                      <Text style={styles.popupRequestrightcontenttext}>
                        : {apiResponseview.SONGNAME}</Text>
                    </View>
                  </View>

                  <View style={styles.popupRequestwrapper}>
                    <View style={styles.popupRequestleftcontent}>
                      <Text style={styles.popupRequestleftcontenttext}>
                        {Object.keys(apiResponseview)[2]}
                      </Text>
                    </View>
                    <View style={styles.popupRequestrightcontent}>
                      <Text style={styles.popupRequestrightcontenttext}>
                        : {apiResponseview.ORIGINALKEY}</Text>
                    </View>
                  </View>

                  <View style={styles.popupRequestwrapper}>
                    <View style={styles.popupRequestleftcontent}>
                      <Text style={styles.popupRequestleftcontenttext}>
                        {Object.keys(apiResponseview)[3]}</Text>
                    </View>
                    <View style={styles.popupRequestrightcontent}>
                      <Text style={styles.popupRequestrightcontenttext}>
                        {/* {apiResponseview?.DJCOMMENT?.[0]} */}
                        : {apiResponseview?.BPM_VALUE}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.popupRequestwrapper}>
                    <View style={styles.popupRequestleftcontent}>
                      <Text style={styles.popupRequestleftcontenttext}>
                        {Object.keys(apiResponseview)[4]}
                      </Text>
                    </View>
                    <View style={styles.popupRequestrightcontent}>
                      <Text style={styles.popupRequestrightcontenttext}>
                        : {apiResponseview.COMMENTS}</Text>
                    </View>
                  </View>

                  <View style={styles.popupRequestwrapper}>
                    <View style={styles.popupRequestleftcontent}>
                      <Text style={styles.popupRequestleftcontenttext}>
                        {Object.keys(apiResponseview)[5]}
                      </Text>
                    </View>
                    <View style={styles.popupRequestrightcontent}>
                      <Text style={styles.popupRequestrightcontenttext}>
                        : {apiResponseview?.DJCOMMENT?.[0]}</Text>
                    </View>
                  </View>

                </View>
              </>
              :
              Modaldata === "Booking" ?
                <>
                  <View>
                    <Text style={styles.popupRequestheading}>Booking Request</Text>
                  </View>
                  <View style={styles.popupRequestDeatils}>
                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>{
                          Object.keys(apiResponseview)[0]
                        }</Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["FAN NAME"]}</Text>
                      </View>
                    </View>
                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[1]}
                        </Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["GUESTS COUNT"]}</Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[2]}</Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["PHONE NUMBER"]}</Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[3]}</Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {formattedDate}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[4]}</Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["BOOKING VENUE"]}</Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[5]}
                        </Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["END TIME OF EVENT"]}</Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[6]}
                        </Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["EVENT PLANING"]}</Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[7]}</Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["EMAIL"]}</Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[8]} </Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["COMMENT"]}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[9]}
                        </Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["START TIME OF EVENT"]}</Text>
                      </View>
                    </View>


                    <View style={styles.bookingReqwrapper}>
                      <View style={styles.popupRequestleftcontent}>
                        <Text style={styles.popupRequestleftcontenttext}>
                          {Object.keys(apiResponseview)[10]}
                        </Text>
                      </View>
                      <View style={styles.popupRequestrightcontent}>
                        <Text style={styles.popupRequestrightcontenttext}>
                          : {apiResponseview["HOURLY CHARGE"]}</Text>
                      </View>
                    </View>

                  </View>

                </>
                :
                <>
                  <View style={styles.profileView}>
                    <Image
                      style={styles.profileImg}
                      source={{
                        uri: `https://app.nosongrequests.com/assets/img/profile/${userInfo?.id}/${userInfo?.profileImg}`,
                      }}
                    />
                    <Text style={styles.profileName}>{
                      userInfo?.name
                    }</Text>
                    <View style={styles.appNameView}>
                      <Ionicons name="headset" size={20} color="#F14247" />
                      <Text style={styles.appNameStyle}>NoSongRequests.com</Text>
                    </View>
                  </View>
                  <View style={styles.qrCodeView}>
                    <Text style={styles.subTitleText}>make a song request</Text>
                    <QRCode
                      value="https://app.nosongrequests.com/login"
                      size={140}
                      linearGradient={['rgb(255,0,0)', 'rgb(0,255,255)']}
                      logo={QRCodeLogo}
                      logoSize={30}
                      logoBackgroundColor={'#fff'}
                    />
                    <Image
                      source={require('../assets/images/scanMe.png')}
                      alt="Scan Me"
                      style={styles.scanMeImg}
                      resizeMode="cover"
                    />
                  </View>
                  <View style={styles.shareView}>
                    <FeatherIcons
                      name="share-2"
                      size={30}
                      color="#F14247"
                      onPress={handleShare}
                    />
                    <View style={styles.informationTextView}>
                      <Text style={styles.noteText}>Note:</Text>
                      <Text style={styles.informationText}> click icon to share </Text>
                    </View>
                  </View>
                </>
          }
        </View>
      </View>

    </Modal >
  );
};

export default ModalComponent;


