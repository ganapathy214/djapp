import React from 'react';
import {Text, View} from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import styles from './style';

const MenuBottomSheet = React.forwardRef(({menuItems, requestMethod}, ref) => {
  const snapPoints = menuItems.length > 1 ? ['20%', '30%'] : ['10%', '15%'];

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose={true}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}>
      {menuItems.map(item => (
        <View key={item.id} style={styles.menuItemBtn}>
          <Text style={styles.menuItemText}>{item.name}</Text>
        </View>
      ))}
    </BottomSheet>
  );
});

export default MenuBottomSheet;
