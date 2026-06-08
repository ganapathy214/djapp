import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import IonIcon from 'react-native-vector-icons/Ionicons';
import EntypoIcon from 'react-native-vector-icons/Entypo';
import base64 from 'react-native-base64';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import moment from 'moment';
import {
  base64regex,
  bookingRequestSwipeAbleRightButtons,
  shoutOutRequestSwipeAbleRightButtons,
  songRequestSwipeAbleLeftButtons,
  songRequestSwipeAbleRightButtons,
  tipRequestSwipeAbleRightButtons,
} from '../constants';
import { bottomSheetRequestOptions, viewBookingRequsest, viewSongRequsest } from '../services/authSvc';
import NotificationModal from './NofiticationModal';
import styles from './style';
import ModalComponent from './ModalComponent';

const NotificationItem = React.forwardRef(
  (
    {
      value,
      index,
      setRequestMethod,
      setViewModalPopUp,
      openLogoutSheet,
      setArchiveState,
      fetchDetails,
      handleSongReq,
      handlebookingReq
    },
    ref,
  ) => {
    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState('');
    const [methodType, setMethodType] = useState('');
    const [showCommentModal, setShowCommentModal] = useState(false);
    const [showSendMessageModal, setShowSendMessageModal] = useState(false);
    const [inputValue, setInputValue] = useState('');
    // const [apiResponseview, setApiResponseview] = useState(""); 

    const { menuRef, logoutRef } = ref;
    const modalContent = showSendMessageModal
      ? 'sendMessage'
      : showCommentModal
        ? 'Comment'
        : '';

    let title = value.REQUEST;
    let subTitle = value.REQUESTBY;

    if (base64regex.test(value.REQUEST)) {
      title = base64.decode(value.REQUEST);
    } else if (base64regex.test(value.REQUESTBY)) {
      subTitle = base64.decode(value.REQUESTBY);
    }

    const openMenuSheet = async () => {
      menuRef.current.snapToIndex(1);
    };



    const handleAddItem = async itemId => {
      const requestData = {
        djId: value.DJID,
        id: value.ID,
        option: itemId,
        METHOD: value.METHOD,
      };

      if (itemId === 'Favorite') {
        requestData.favor = +value.FAVORITE ? 0 : 1;
      } else if (itemId === 'Comment') {
        requestData.Comment = inputValue;
        setShowCommentModal(true);
      } else if (itemId === 'sendMessage') {
        requestData.message = inputValue;
        requestData.toPhoneNumber = value.REQUESTERPHONENUMBER;
        setShowSendMessageModal(true);
      }

      if (inputValue !== '' || itemId === "Completed" || itemId === "Played" || itemId === "Favorite") {
        try {
          const res = await bottomSheetRequestOptions(requestData);
          console.log('res->', res);
          if (res && res.statusCode === 200) {
            setShowCommentModal(false);
            setShowSendMessageModal(false);
            fetchDetails();
          }
        } catch (error) {
          console.error('error', error);
        }
      }
    };

    const viewSong = async (value) => {
      const requestData = value.ID
      try {
        const res = await viewSongRequsest({ songId: requestData });
        if (res) {
          console.log('viewSong: ', res);
          handleSongReq({ ...res, isNewUser: "Songview" })
        }
      } catch (error) {
        console.error('error', error);
      }

    }

    const viewBooking = async (value) => {
      const requestData = value.ID
      try {
        const res = await viewBookingRequsest({ bookingId: requestData });
        if (res) {
          console.log('viewBooking: ', res);
          handlebookingReq({ ...res, isSecondNewUser: "Booking" })
        }
      } catch (error) {
        console.error('error', error);
      }

    }

    const renderIcons = method => {
      if (method === 'ShoutOutRequest') {
        return <Ionicons name="megaphone" color="#fff" size={20} />;
      } else if (method === 'BookingRequest') {
        return (
          <MaterialCommunityIcons
            name="calendar-clock"
            color="#fff"
            size={20}
          />
        );
      } else if (method === 'SongRequest') {
        return <Ionicons name="musical-notes-outline" color="#fff" size={20} />;
      } else {
        return <Text style={[styles.dollarIcon, { color: 'green' }]}>$</Text>;
      }
    };

    // -------------- swipeAble actions area -----------------------------

    const renderSwippleAbleLeftAction = method => {
      if (method === 'ShoutOutRequest') {
        return true;
      } else if (method === 'BookingRequest') {
        return true;
      } else if (method === 'SongRequest') {
        const btnIcon = songRequestSwipeAbleLeftButtons.map(btn => (
          <View key={btn.id} style={styles.swipeAbleBtnView}>
            <TouchableOpacity
              style={[
                styles.iconBtnView,
                { backgroundColor: btn.backgroundColor },
              ]}
              onPress={() => {
                if (btn.name === 'View') {

                  viewSong(value);
                  // handleAddItem(btn.name);
                } else {
                  handleAddItem(btn.name);
                }
              }}>
              <EntypoIcon name={btn.icon} size={30} color={btn.iconColor} />
              <Text
                style={{ fontFamily: 'Arial', fontSize: 15, color: btn.color }}>
                {btn.name}
              </Text>
            </TouchableOpacity>
          </View>
        ));

        return btnIcon;
      } else if (method === 'Tipslog') {
        return true;
      }
    };

    // ------------ right actions

    const renderSwippleAbleRightAction = method => {
      if (method === 'ShoutOutRequest') {
        const btnIcon = shoutOutRequestSwipeAbleRightButtons.map(btn => (
          <View key={btn.id} style={styles.swipeAbleBtnView}>
            <TouchableOpacity
              style={[
                styles.iconBtnView,
                { backgroundColor: btn.backgroundColor },
              ]}
              onPress={() => {
                if (btn.name === 'Complete') {
                  handleAddItem(btn.apiName);
                } else if (btn.apiName === 'sendMessage') {
                  setShowSendMessageModal(true);
                } else {
                  handleAddItem(btn.name);
                }
              }}>
              <IonIcon name={btn.icon} size={30} color={btn.iconColor} />
              <Text
                style={{ fontFamily: 'Arial', fontSize: 15, color: btn.color }}>
                {btn.name}
              </Text>
            </TouchableOpacity>
          </View>
        ));
        return btnIcon;
      } else if (method === 'BookingRequest') {
        const btnIcon = bookingRequestSwipeAbleRightButtons.map(btn => (
          <View key={btn.id} style={styles.swipeAbleBtnView}>
            <TouchableOpacity
              style={[
                styles.iconBtnView,
                { backgroundColor: btn.backgroundColor },
              ]}
              onPress={() => {
                if (btn.name === 'View') {
                  viewBooking(value);
                } else {
                  if (btn.apiName) {
                    handleAddItem(btn.apiName);
                  } else {
                    handleAddItem(btn.name);
                  }
                }
              }}>
              {btn.name === 'View' ? (
                <EntypoIcon name={btn.icon} size={30} color={btn.iconColor} />
              ) : (
                <IonIcon name={btn.icon} size={30} color={btn.iconColor} />
              )}

              <Text
                style={{ fontFamily: 'Arial', fontSize: 15, color: btn.color }}>
                {btn.name}
              </Text>
            </TouchableOpacity>
          </View>
        ));

        return btnIcon;
      } else if (method === 'SongRequest') {
        const btnIcon = songRequestSwipeAbleRightButtons.map(btn => (
          <View key={btn.id} style={styles.swipeAbleBtnView}>
            <TouchableOpacity
              style={[
                styles.iconBtnView,
                { backgroundColor: btn.backgroundColor },
              ]}
              onPress={() => {
                if (btn.name === 'More') {
                  openLogoutSheet();
                  setArchiveState(true);
                  setRequestMethod(value);
                } else if (btn.name === 'Comment') {
                  setShowCommentModal(true);
                } else {
                  handleAddItem(btn.name);
                }
              }}>
              <IonIcon name={btn.icon} size={30} color={btn.iconColor} />

              <Text
                style={{ fontFamily: 'Arial', fontSize: 15, color: btn.color }}>
                {btn.name}
              </Text>
            </TouchableOpacity>
          </View>
        ));

        return btnIcon;
      } else if (method === 'Tipslog') {
        const btnIcon = tipRequestSwipeAbleRightButtons.map(btn => (
          <View key={btn.id} style={styles.swipeAbleBtnView}>
            <TouchableOpacity
              style={[
                styles.iconBtnView,
                { backgroundColor: btn.backgroundColor },
              ]}
              onPress={() => {
                if (btn.apiName) {
                  handleAddItem(btn.apiName);
                } else {
                  handleAddItem(btn.name);
                }
              }}>
              <IonIcon name={btn.icon} size={30} color={btn.iconColor} />
              <Text
                style={{ fontFamily: 'Arial', fontSize: 15, color: btn.color }}>
                {btn.name}
              </Text>
            </TouchableOpacity>
          </View>
        ));

        return btnIcon;
      }
    };
    // -------------------- swipeAble actions area end ---------------------------

    useEffect(() => {
      if (value?.METHOD) {
        setMethodType(value.METHOD);
      }
    }, []);


    return (
      <View>
        <Swipeable
          renderLeftActions={() => renderSwippleAbleLeftAction(methodType)}
          renderRightActions={() => renderSwippleAbleRightAction(methodType)}>
          <View
            style={[
              styles.notificationView,
              { backgroundColor: index % 2 == 0 ? '#000000' : '#2D3133' },
            ]}>
            <View style={styles.notificationMessageView}>
              <View style={styles.wrapper}>
                <Text ellipsizeMode="tail" numberOfLines={1}>
                  <Text style={styles.notificationText}>{title}</Text>

                  {!!value?.REQUESTERPHONENUMBER && (
                    <Text
                      style={[
                        styles.notificationText,
                      ]}>{` (${value.REQUESTERPHONENUMBER})`}</Text>
                  )}

                  {value?.BPM && value?.ORIGINALKEY && (
                    <Text
                      style={[
                        styles.notificationText,
                      ]}>{` (${value.BPM} BPM, ${value.ORIGINALKEY} Key)`}</Text>
                  )}
                </Text>
              </View>

              <View style={[styles.wrapper]}>
                {renderIcons(value.METHOD)}

                {value.METHOD == 'Tipslog' ? (
                  <View style={[styles.primaryView]}>
                    <Text style={[styles.subTitle, { color: 'green', flex: 3 }]}>
                      {subTitle}
                    </Text>
                    <Text style={[styles.subTitle, { marginLeft: 20, flex: 1 }]}>
                      {moment().format('MMM D', value.DATEOFEVENT)}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.primaryView}>
                    <Text style={[styles.subTitle, { flex: 3 }]}>
                      {subTitle} {moment().format('MMM D', value.DATEOFEVENT)}
                    </Text>
                    <Text style={[styles.subTitle, { marginLeft: 20, flex: 1 }]}>
                      {moment().format('MMM D', value.DATEOFEVENT)}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </Swipeable>

        {modalContent && (
          <NotificationModal
            animationType="slide"
            transparent={true}
            visible={showSendMessageModal || showCommentModal}
            onRequestClose={() => {
              if (showSendMessageModal) {
                setShowSendMessageModal(false);
              } else if (showCommentModal) {
                setShowCommentModal(false);
              }
            }}
            content={modalContent}
            inputValue={inputValue}
            setInputValue={setInputValue}
            onCancel={() => {
              setShowSendMessageModal(false);
              setShowCommentModal(false);
              setInputValue('');
            }}
            onAdd={() => {
              handleAddItem(modalContent);
              setInputValue('');
            }}
          />
        )}
      </View>
    );
  },
);

export default NotificationItem;
