import { WebView } from 'react-native-webview';

const ReactNativeWebView = ({ route }) => {

  const { itemURL } = route.params;

  return <WebView source={{ uri: itemURL }} style={{ flex: 1 }} />;
};

export default ReactNativeWebView;
