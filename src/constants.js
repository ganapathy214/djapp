export const nameRegEx = /^(?=.*[a-zA-Z].*[a-zA-Z])[a-zA-Z0-9_.+\s]+$/;

export const emailRegEx =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9])+$/;

export const pattern = /^[0-9]{10}$/;

export const base64regex =
  /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;

export const actionLinks = [
  {
    id: 1,
    title: 'QR code',
    setPath: '',
    linkIcon: 'qr-code-outline',
  },
  {
    id: 2,
    title: 'make song request',
    setPath: 'makeRequest',
    linkIcon: 'musical-notes-outline',
  },
  {
    id: 3,
    title: 'view song request',
    setPath: 'viewSongRequest',
    linkIcon: 'reader-outline',
  },
  {
    id: 4,
    title: 'settings',
    setPath: 'settings',
    linkIcon: 'settings-outline',
  },
  {
    id: 5,
    title: 'make shoutOut request',
    setPath: 'makeShoutoutReq',
    linkIcon: 'megaphone-outline',
  },
  {
    id: 6,
    title: 'view shoutOut request',
    setPath: 'viewShoutoutReq',
    linkIcon: 'reader-outline',
  },
];

export const ShoutOutRequestMenu = [
  {id: 1, name: 'Complete'},
  {id: 2, name: 'Send Message'},
  {id: 3, name: 'Archive'},
];

export const SongRequestMenu = [
  {id: 1, name: 'Favorite'},
  {id: 2, name: 'Played'},
  {id: 3, name: 'Comment'},
  {id: 4, name: 'Archive'},
];

export const BookingAndTipRequestMenu = [
  {
    id: 1,
    name: 'markAsRead',
  },
];

export const shareOptions = {
  shareURL: 'https://app.nosongrequests.com/login',
};


// -- swipeAble left action buttons
const songRequestSwipeAbleLeftButtons = [
  {
    id: 1,
    name: 'View',
    color: '#be63f9',
    backgroundColor: '#f5e6fe',
    icon: 'notification',
    iconColor: '#be63f9',
  },
  {
    id: 2,
    name: 'Favorite',
    color: '#ffd200',
    backgroundColor: '#fff9dd',
    icon: 'star',
    iconColor: '#ffd200',
  },
];

// -- swipeAble right action buttons
const songRequestSwipeAbleRightButtons = [
  {
    id: 1,
    name: 'Comment',
    color: '#fff',
    backgroundColor: '#8d0cf8',
    icon: 'chatbubble-ellipses',
    iconColor: '#fff',
  },
  {
    id: 2,
    name: 'Played',
    color: '#607d8b',
    backgroundColor: '#cfd8dc',
    icon: 'play-skip-back',
    iconColor: '#607d8b',
  },
  {
    id: 3,
    name: 'More',
    color: '#5caf00',
    backgroundColor: '#dff9cd',
    icon: 'ellipsis-horizontal',
    iconColor: '#5caf00',
  },
];

const shoutOutRequestSwipeAbleRightButtons = [
  {
    id: 1,
    name: 'Complete',
    apiName: 'Completed',
    color: '#fff',
    backgroundColor: '#88c941',
    icon: 'checkmark-circle',
    iconColor: '#fff',
  },
  {
    id: 2,
    name: 'Send Message',
    apiName: 'sendMessage',
    color: '#fff',
    backgroundColor: '#7737eb',
    icon: 'paper-plane',
    iconColor: '#fff',
  },
];
const bookingRequestSwipeAbleRightButtons = [
  {
    id: 1,
    name: 'View',
    color: '#be63f9',
    backgroundColor: '#f5e6fe',
    icon: 'notification',
    iconColor: '#be63f9',
  },
  {
    id: 2,
    name: 'Complete',
    apiName: 'Completed',
    color: '#fff',
    backgroundColor: '#88c941',
    icon: 'checkmark-circle',
    iconColor: '#fff',
  },
];

const tipRequestSwipeAbleRightButtons = [
  {
    id: 1,
    name: 'Complete',
    apiName: 'Completed',
    color: '#be63f9',
    backgroundColor: '#f5e6fe',
    icon: 'checkmark-circle',
    iconColor: '#be63f9',
  },
];

export {
  songRequestSwipeAbleLeftButtons,
  songRequestSwipeAbleRightButtons,
  shoutOutRequestSwipeAbleRightButtons,
  bookingRequestSwipeAbleRightButtons,
  tipRequestSwipeAbleRightButtons,
};
