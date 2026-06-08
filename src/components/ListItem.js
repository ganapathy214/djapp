import { Text, TouchableOpacity, View } from 'react-native';
import IonIcons from 'react-native-vector-icons/Ionicons';
import styles from './style';

const ActionListItem = ({
  item,
  setModalVisible,
  navigation,
  userInfo,
}) => {
  const handleOpen = item => {
    if (item.title === "QR code") {
      setModalVisible(true);
    } else {
      navigation.navigate('WebView', {
        itemURL: `https://dev.nosongrequests.com/login/checkLogin?setPath=${item.setPath}&secureEmail=${userInfo.secureEmail}`,
      });
    }
  };

  return (
    <TouchableOpacity
      style={styles.actionBtnView}
      onPress={() => handleOpen(item)}
      activeOpacity={0.6}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
        }}>
        <IonIcons name={item.linkIcon} size={20} color="#FFFFFF" />
        <Text style={[styles.actionTitle]}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ActionListItem;
