export const Reducer = (state, action) => {
  switch (action.type) {
    case 'SUCCESS':
      return {
        value: action.payload,
      };
    case 'FAILURE':
      return {
        value: action.payload,
      };
    default:
      return state;
  }
};
