import {TextInput} from 'react-native';

const TextInputField = props => {
  const {
    style,
    inputMode,
    keyboardType,
    placeholder,
    placeholderTextColor,
    maxLength,
    multiline,
    onChangeText,
    name,
    value,
    hidden,
    ...rest
  } = props;

  const onChange = val => {
    onChangeText && onChangeText(val, name);
  };

  return (
    <TextInput
      underlineColorAndroid="transparent"
      style={style}
      onChangeText={onChange}
      value={value}
      inputMode={inputMode}
      keyboardType={keyboardType}
      placeholder={placeholder}
      placeholderTextColor={placeholderTextColor}
      maxLength={maxLength}
      multiline={multiline}
      secureTextEntry={hidden ? true : false}
      {...rest}
    />
  );
};

export default TextInputField;
