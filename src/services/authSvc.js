import apiRequest from './httpSvc';

const postLogin = async body => {
  return await apiRequest('login', 'post', body);
};

const postLogout = async () => {
  return await apiRequest('logout', 'post');
};

const postForgotPwd = async body => {
  return await apiRequest('forgetPassword', 'post', body);
};

const bottomSheetRequestOptions = async body => {
  return await apiRequest('djOptions', 'post', body);
};

const viewSongRequsest = async body => {
  return await apiRequest('viewSong', 'post', body);
}

const viewBookingRequsest = async body => {
  return await apiRequest('viewBooking', 'post', body);
}

const clearNotification = async (body) => {
  return await apiRequest('clearNotification', 'post', body);
}

export { postLogin, postLogout, postForgotPwd, bottomSheetRequestOptions, clearNotification, viewSongRequsest, viewBookingRequsest };
