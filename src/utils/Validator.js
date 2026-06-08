import {emailRegEx, nameRegEx, pattern} from '../constants';

const validator = fields => {
  let validation = {};
  Object.keys(fields).forEach(key => {
    if (!fields[key].trim()) {
      validation = {...validation, [key]: `This field is required`};
    } else if (
      fields[key] &&
      (key === 'UserName' || key === 'email') &&
      !emailRegEx.test(fields[key]) &&
      !nameRegEx.test(fields[key]) &&
      !pattern.test(fields[key])
    ) {
      validation = {...validation, [key]: `A valid input is required`};
    }
  });
  return validation;
};

export default validator;
