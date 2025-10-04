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
import { moderateScale } from 'react-native-size-matters';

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
  textMandatory: (value) => (!value ? 'This field is required' : ''),
  name: (value) =>
    !value
      ? 'Name is required'
      : /^[a-zA-Z ]+$/.test(value)
      ? ''
      : 'Invalid name',
  email: (value) =>
    !value
      ? 'Email is required'
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? ''
      : 'Invalid email',
  phone: (value) =>
    !value
      ? 'Phone is required'
      : /^\d{10}$/.test(value)
      ? ''
      : 'Phone must be 10 digits',
  zip: (value) =>
    !value
      ? 'Zip is required'
      : /^\d{5,6}$/.test(value)
      ? ''
      : 'Invalid Zip Code',
  password: (value) =>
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
    setError(errMsg);
    if (onError) onError(errMsg);
  };

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.inputContainer,
          { borderColor: error ? colors.red : colors.border },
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
          style={[styles.input, typography.textInput, { color: colors.text }]}
          value={value}
          onChangeText={handleChange}
          placeholder={placeholder}
          placeholderTextColor={colors.textInputPlaceholder}
          // keyboardType={getKeyboardType()}
          secureTextEntry={isPasswordType && hidePassword}
          autoCapitalize={type === 'email' || type === 'password' ? 'none' : 'sentences'}
          {...rest}
        />

        {/* Password Toggle */}
        {isPasswordType && (
          <TouchableOpacity
            onPress={() => setHidePassword((prev) => !prev)}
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
      {error ? <Text style={[styles.error, { color: colors.red }]}>{error}</Text> : null}
    </View>
  );
};

export default InputComponent;

// -----------------------------
// Styles
// -----------------------------
const styles = StyleSheet.create({
  wrapper: { marginBottom: moderateScale(16), width: '100%' },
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
