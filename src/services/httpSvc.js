import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import qs from 'qs';

export const baseUrl = 'https://api.nosongrequests.com';

const requestOptions = async (url, method, body) => {
  const accessToken = await AsyncStorage.getItem('token');

  const _url = `${baseUrl}/${url}`;

  let options = {
    url: _url,
    method,
    headers: {
      Authorization: accessToken,
    },
  };

  
  if (body) {
    options = {
      ...options,
      data: qs.stringify(body),
    };
  }

  return options;
};

const apiRequest = async (url, method, body) => {
  const options = await requestOptions(url, method, body);

  const result = await axios(options)
    .then(res => res.data)
    .catch(err => err);

  return result;
};

export default apiRequest;
