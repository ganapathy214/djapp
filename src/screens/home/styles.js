import {Dimensions, StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#000000',
  },
  headerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    height: 80,
  },
  actionView: {
    height: 'auto',
    width: '100%',
    justifyContent: 'space-around',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingBottom: 20,
    marginBottom: 20,
  },
  dynamicContentView: {
    marginTop: 5,
    marginBottom: 20,
    padding: 5,
    width: Dimensions.get('window').width - 25,
  },
  noDataText: {
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'center',
    color: '#FFFFFF',
    marginTop: 30,
  },
  loadingView: {
    flex: 1,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  clearall:{
         borderWidth: 1,
          borderColor: 'white',
          alignItems: 'center',
          justifyContent: 'center',
          width: 78,
          position: 'absolute',
          bottom: 40,
          right: 20,
          height: 45,
          backgroundColor: 'white',
          borderRadius: 100,
          opacity: 0.7,
  }
});
