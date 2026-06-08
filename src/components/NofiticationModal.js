import {useState} from 'react';
import {Text, View, Modal, Pressable, TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextInputField from '../components/TextInput';
import styles from './style';

const NotificationModal = props => {
  const [clicked, setClicked] = useState(false);

  return (
    <Modal
      animationType={props.animationType}
      transparent={props.transparent}
      visible={props.visible}
      onRequestClose={props.onRequestClose}>
      <View style={styles.completeCenteredview}>
        <View style={styles.notificationmodalView}>
          {props.content === 'Comment' ? (
            ''
          ) : (
            <Pressable onPress={props.onCancel} style={styles.sendCloseBtn}>
              <Ionicons name="close-circle-outline" size={30} color="#CCCCCC" />
            </Pressable>
          )}
          <TextInputField
            style={[
              styles.input,
              {
                borderColor: clicked ? '#031C3F' : 'orange',
                color: 'white',
                backgroundColor: '#1a1b1b',
                marginTop: 10,
              },
            ]}
            placeholder={
              props.content === 'Comment'
                ? 'Add Comment'
                : 'Send Shoutout Comment'
            }
            placeholderTextColor="white"
            value={props.inputValue}
            numberOfLines={props.content === 'Comment' ? 2 : 4}
            onChangeText={text => props.setInputValue(text)}
            onFocus={() => {
              setClicked(true);
            }}
            onBlur={() => {
              setClicked(false);
            }}
          />
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, styles.cancelButton]}
              onPress={props.onCancel}>
              <Text style={styles.textStyle}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.button, styles.addButton]}
              onPress={props.onAdd}>
              <Text style={styles.textStyle}>
                {props.content === 'Comment' ? 'Add' : 'Send'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
export default NotificationModal;
