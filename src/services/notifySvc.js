import apiRequest from './httpSvc';

export const postNotificationList = async body => {
  return await apiRequest('notificationList', 'post', body);
};
