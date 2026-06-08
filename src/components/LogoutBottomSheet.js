import React, {useRef} from 'react';
import {Text, TouchableOpacity} from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import FeatherIcon from 'react-native-vector-icons/Feather';
import styles from './style';
import {bottomSheetRequestOptions} from '../services/authSvc';

const LogoutBottomSheet = React.forwardRef(
  ({onClick, archiveState, requestMethod, fetchDetails}, ref) => {
    const handleMenuItemClick = async itemId => {
      const requestData = {
        djId: requestMethod.DJID,
        id: requestMethod.ID,
        option: itemId,
        METHOD: requestMethod.METHOD,
      };

      try {
        const res = await bottomSheetRequestOptions(requestData);
        if (res) {
          console.log('Archive res:', res);
          if (res.statusCode === 200) {
            ref.current.close();
            fetchDetails();
          }
        } else {
        }
      } catch (error) {
        console.error('Archive error', error);
      }
    };
    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={['10%', '15%']}
        enablePanDownToClose={true}
        backgroundStyle={styles.background}
        handleIndicatorStyle={styles.indicator}>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => {
            if (archiveState) {
              handleMenuItemClick('Archive');
            } else {
              onClick();
            }
          }}>
          <FeatherIcon
            name={archiveState ? 'archive' : 'log-out'}
            color={'#FF7900'}
            size={25}
            style={{paddingRight: 10}}
          />
          <Text style={styles.logoutBtnText}>
            {archiveState ? 'Archive' : 'Logout'}
          </Text>
        </TouchableOpacity>
      </BottomSheet>
    );
  },
);

export default LogoutBottomSheet;
