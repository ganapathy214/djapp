import { useEffect, useState, useRef, useMemo } from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScrollView } from 'react-native-virtualized-view';
import {
  BookingAndTipRequestMenu,
  ShoutOutRequestMenu,
  SongRequestMenu,
  actionLinks,
} from '../../constants';
import LogoutBottomSheet from '../../components/LogoutBottomSheet';
import NotificationItem from '../../components/NotificationItem';
import { postNotificationList } from '../../services/notifySvc';
import MenuBottomSheet from '../../components/MenuBottomSheet';
import ModalComponent from '../../components/ModalComponent';
import ActionListItem from '../../components/ListItem';
import { useAuth } from '../../context/AuthContext';
import { bottomSheetRequestOptions, clearNotification, postLogout } from '../../services/authSvc';
import { styles } from './styles';

const Home = ({ navigation, props }) => {
  const [notificationList, setNotificationList] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState({});
  const [actionId, setActionId] = useState(null);
  const [requestMethod, setRequestMethod] = useState('');
  const [viewModalPopUp, setViewModalPopUp] = useState(false);
  const [archiveState, setArchiveState] = useState(false);
  const { logOut, setIsLoading: setAuthLoading } = useAuth();
  const [Modaldata, setModaldata] = useState([]);
  const [apiResponseview, setApiResponseview] = useState([]);
  const menuSheetRef = useRef(null);
  const logoutSheetRef = useRef(null);


  const fetchDetails = async () => {
    try {
      setIsLoading(true);
      const info = JSON.parse(await AsyncStorage.getItem('userInfo'));
      const res = await postNotificationList({ djId: info?.id });
      setUserInfo(info);
      setNotificationList(res?.data);
    } catch (error) {
      console.error('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setAuthLoading(true);
      const res = await postLogout();
      if (res?.data === 'Successfully Log out') {
        logOut();
        logoutSheetRef.current?.close();
      }
    } catch (error) {
      console.error('error', error);
    } finally {
      setAuthLoading(false);
    }
  };

  const clearnotification = async () => {

    const categorizedRequests = {
      SongRequest: "",
      ShoutOutRequest: "",
      BookingRequest: "",
      Tipslog: ""
    };

    notificationList.forEach((product) => {
      const method = product.METHOD;
      const id = product.ID;

      if (method && id && categorizedRequests[method] === "") {
        categorizedRequests[method] = id.toString();
      } else {
        categorizedRequests[method] = categorizedRequests[method] + `,${id}`;
      }
    });

    try {
      const res = await clearNotification(categorizedRequests);
      if (res && res.statusCode === 200) {
        console.log('clearnotification res: ', res);
        fetchDetails()
      } else {
      }
    } catch (error) {
      console.error('clearnotification error', error);
    }
  };

  const handleArchive = async () => {
    const requestData = {
      djId: requestMethod.DJID,
      id: requestMethod.ID,
      option: 'Archive',
      METHOD: requestMethod.METHOD,
    };

    try {
      const res = await bottomSheetRequestOptions(requestData);
      if (res) {
        console.log('Archive res: ', res);
      } else {
      }
    } catch (error) {
      console.error('Archive error', error);
    }
  };

  const menuItems = useMemo(() => {
    if (requestMethod.METHOD === 'ShoutOutRequest') {
      return ShoutOutRequestMenu;
    } else if (requestMethod.METHOD === 'SongRequest') {
      return SongRequestMenu;
    }
    return BookingAndTipRequestMenu;
  }, [requestMethod]);

  const openLogoutSheet = () => {
    setArchiveState(false);
    menuSheetRef.current.close();
    logoutSheetRef.current.snapToIndex(1);
  };


  const handleSongReq = (res) => {
    const firstuser = res.isNewUser
    setModaldata(firstuser)
    setApiResponseview(res.data)
    setViewModalPopUp(true)
  }

  const handlebookingReq = (res) => {
    const Seconduser = res.isSecondNewUser
    setModaldata(Seconduser)
    setApiResponseview(res.data)
    setViewModalPopUp(true)
  }


  useEffect(() => {
    fetchDetails();
  }, []);



  return (
    <View style={[styles.container]}>
      <View style={styles.headerView}>
        <Text
          style={{
            fontSize: 26,
            color: '#FFFFFF',
            fontWeight: 'bold',
            letterSpacing: 1.5,
            textTransform: 'capitalize',
          }}>
          {userInfo?.name}
        </Text>
        <TouchableOpacity
          style={{ paddingRight: 5 }}
          onPress={openLogoutSheet}
          activeOpacity={0.6}>
          <Image
            source={{
              uri: `https://app.nosongrequests.com/assets/img/profile/${userInfo?.id}/${userInfo?.profileImg}`,
            }}
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              resizeMode: 'contain',
            }}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.actionView}>
        {actionLinks.map(item => (
          <ActionListItem
            item={item}
            key={item.id}
            actionId={actionId}
            setActionId={setActionId}
            setModalVisible={setIsModalVisible}
            navigation={navigation}
            userInfo={userInfo}
          />
        ))}
      </View>

      {!isLoading ? (
        <ScrollView nestedScrollEnabled={true}>
          <ScrollView horizontal={true}>
            <FlatList
              data={notificationList}
              renderItem={({ item, index }) => (
                <NotificationItem
                  ref={{ menuRef: menuSheetRef, logoutRef: logoutSheetRef }}
                  setRequestMethod={setRequestMethod}
                  value={item}
                  index={index}
                  viewModalPopUp={viewModalPopUp}
                  setViewModalPopUp={setViewModalPopUp}
                  handleSongReq={handleSongReq}
                  handlebookingReq={handlebookingReq}
                  openLogoutSheet={openLogoutSheet}
                  setArchiveState={setArchiveState}
                  fetchDetails={fetchDetails}
                />
              )}
              keyExtractor={(item, idx) => `${item.id}-${idx}`}
              showsVerticalScrollIndicator={false}
              style={styles.dynamicContentView}
              ListEmptyComponent={() => (
                <Text style={styles.noDataText}>No Notification Data</Text>
              )}
            />
          </ScrollView>
        </ScrollView>
      ) : (
        <View style={styles.loadingView}>
          <ActivityIndicator color="#FFFFFF" size={40} />
        </View>
      )}

      <ModalComponent
        animationType="slide"
        transparent={false}
        isModalVisible={viewModalPopUp || isModalVisible}
        setIsModalVisible={setIsModalVisible}
        setViewModalPopUp={setViewModalPopUp}
        apiResponseview={apiResponseview}
        setApiResponseview={setApiResponseview}
        Modaldata={Modaldata}
        setModaldata={setModaldata}
      />

      <MenuBottomSheet
        ref={menuSheetRef}
        menuItems={menuItems}
        requestMethod={requestMethod}
      />

      <LogoutBottomSheet
        ref={logoutSheetRef}
        onClick={handleLogout}
        archiveState={archiveState}
        requestMethod={requestMethod}
        handleArchive={handleArchive}
        fetchDetails={fetchDetails}
      />
      <TouchableOpacity
        style={styles.clearall}
        onPress={() => {
          clearnotification()
        }}
      >
        <Text style={{ color: "black" }}>Clear all</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;
