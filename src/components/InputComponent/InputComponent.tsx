import React, { useState, useMemo } from 'react';
import {
  TextInput,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInputProps,
  KeyboardTypeOptions,
  ImageSourcePropType,
} from 'react-native';
import { useTheme } from '../../utils/theme';
import { moderateScale, ViewStyle } from 'react-native-size-matters';

// -----------------------------
// Validation Types
// -----------------------------
type ValidationType =
  | 'text'
  | 'textMandatory'
  | 'name'
  | 'email'
  | 'phone'
  | 'zip'
  | 'password';

const validators: Record<ValidationType, (value: string) => string> = {
  text: () => '',
  textMandatory: value => (!value ? 'This field is required' : ''),
  name: value =>
    !value
      ? 'Name is required'
      : /^[a-zA-Z ]+$/.test(value)
      ? ''
      : 'Invalid name',
  email: value =>
    !value
      ? 'Email is required'
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? ''
      : 'Invalid email',
  phone: value => {
    if (!value) return 'Phone number is required';

    const trimmed = value.trim();

    if (/\s/.test(trimmed)) return 'Phone number must not contain spaces';
    if (!/^\d+$/.test(trimmed))
      return 'Phone number can only contain digits (0–9)';
    if (trimmed.length !== 10)
      return 'Phone number must be exactly 10 digits long';

    return '';
  },
  zip: value =>
    !value
      ? 'Zip is required'
      : /^\d{5,6}$/.test(value)
      ? ''
      : 'Invalid Zip Code',
  password: value =>
    !value
      ? 'Password is required'
      : value.length >= 6
      ? ''
      : 'Password must be at least 6 characters',
};

// -----------------------------
// Props
// -----------------------------
interface InputComponentProps extends Omit<TextInputProps, 'onChangeText'> {
  value: string;
  onChangeText: (text: string) => void;

  type?: ValidationType;
  keyboardType?: KeyboardTypeOptions;

  prefixIcon?: ImageSourcePropType;
  suffixIcon?: ImageSourcePropType;
  onPressPrefix?: () => void;
  onPressSuffix?: () => void;

  onError?: (error: string) => void;
  onValidated?: (isValid: boolean) => void; // ✅ NEW callback
  containerStyle: ViewStyle;
}

// -----------------------------
// Component
// -----------------------------
const InputComponent: React.FC<InputComponentProps> = ({
  value,
  onChangeText,
  placeholder,
  type = 'text',
  keyboardType,
  prefixIcon,
  suffixIcon,
  onPressPrefix,
  onPressSuffix,
  onError,
  onValidated, // ✅ new prop
  containerStyle,
  ...rest
}) => {
  const { colors, typography } = useTheme();

  const isPasswordType = type === 'password';
  const [hidePassword, setHidePassword] = useState(isPasswordType);
  const [error, setError] = useState('');

  const getKeyboardType = useMemo((): KeyboardTypeOptions => {
    if (keyboardType) return keyboardType;
    switch (type) {
      case 'email':
        return 'email-address';
      case 'phone':
      case 'zip':
        return 'numeric';
      default:
        return 'default';
    }
  }, [type, keyboardType]);

  const handleChange = (val: string) => {
    onChangeText(val);

    const errMsg = validators[type](val);
    const isValid = errMsg === '';

    setError(errMsg);
    onError?.(errMsg);
    onValidated?.(isValid); // ✅ notify parent whether valid or not
  };

  return (
    <View style={[styles.wrapper, containerStyle]}>
      <View
        style={[
          styles.inputContainer,
          { borderColor: error ? colors.red : colors.textInputPlaceholder },
        ]}
      >
        {/* Prefix Icon */}
        {prefixIcon && (
          <TouchableOpacity onPress={onPressPrefix} style={styles.iconWrapper}>
            <Image source={prefixIcon} style={styles.icon} />
          </TouchableOpacity>
        )}

        {/* TextInput */}
        <TextInput
          style={[
            styles.input,
            typography.textInput,
            { color: colors.textInputPlaceholder },
          ]}
          value={value}
          onChangeText={handleChange}
          placeholder={placeholder}
          placeholderTextColor={colors.textInputPlaceholder}
          // keyboardType={getKeyboardType()}
          secureTextEntry={isPasswordType && hidePassword}
          autoCapitalize={
            type === 'email' || type === 'password' ? 'none' : 'sentences'
          }
          {...rest}
        />

        {/* Password Toggle */}
        {isPasswordType && (
          <TouchableOpacity
            onPress={() => setHidePassword(prev => !prev)}
            style={styles.iconWrapper}
          >
            <Text style={{ color: colors.primary }}>
              {hidePassword ? 'Show' : 'Hide'}
            </Text>
          </TouchableOpacity>
        )}

        {/* Suffix Icon */}
        {suffixIcon && !isPasswordType && (
          <TouchableOpacity onPress={onPressSuffix} style={styles.iconWrapper}>
            <Image source={suffixIcon} style={styles.icon} />
          </TouchableOpacity>
        )}
      </View>

      {/* Error Message */}
      {error ? (
        <Text style={[typography.textInputError, { color: colors.red }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
};

export default InputComponent;

// -----------------------------
// Styles
// -----------------------------
const styles = StyleSheet.create({
  wrapper: { width: '100%' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(10),
    minHeight: moderateScale(44),
  },
  input: {
    flex: 1,
    fontSize: moderateScale(14),
    paddingVertical: moderateScale(8),
  },
  error: {
    marginTop: moderateScale(4),
    fontSize: moderateScale(12),
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(6),
  },
  icon: { width: 20, height: 20, resizeMode: 'contain' },
});
