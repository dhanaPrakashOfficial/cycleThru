import React, { useState, useEffect } from 'react';
import { TextInput, StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';

const validators = {
  text: value => '',
  textMandatory: value => (!value ? 'This field is required' : ''),
  name: value =>
    !value ? 'Name is required' : /^[a-zA-Z ]+$/.test(value) ? '' : 'Invalid name',
  email: value =>
    !value
      ? 'Email is required'
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? ''
      : 'Invalid email',
  phone: value =>
    !value
      ? 'Phone is required'
      : /^\d{10}$/.test(value)
      ? ''
      : 'Phone must be 10 digits',
  zip: value =>
    !value ? 'Zip is required' : /^\d{5,6}$/.test(value) ? '' : 'Invalid Zip Code',
};

const InputComponent = ({
  value,
  onChangeText,
  onBlur,
  placeholder,
  type = 'text',          // validation type
  keyboardType,
  secureTextEntry,
  placeholderAlign = 'left',
  prefixText,
  suffixText,
  prefixIcon,
  suffixIcon,
  onPressPrefix,
  onPressSuffix,
  onError,                // callback for live error
}) => {
  const [isPasswordVisible, setPasswordVisible] = useState(!secureTextEntry);
  const [error, setError] = useState('');

  // Validate live
  const handleChange = val => {
    onChangeText(val);
    const errMsg = validators[type](val);
    setError(errMsg);
    if (onError) onError(errMsg); // pass error to parent if needed
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.inputContainer}>
        {/* Prefix Icon */}
        {prefixIcon && (
          <TouchableOpacity onPress={onPressPrefix}>
            <Image source={{ uri: prefixIcon }} style={styles.icon} />
          </TouchableOpacity>
        )}

        {/* Prefix Text */}
        {prefixText && <Text style={styles.prefixText}>{prefixText}</Text>}

        <TextInput
          style={[styles.input, error ? styles.inputError : null, { textAlign: placeholderAlign }]}
          value={value}
          onChangeText={handleChange}
          onBlur={onBlur}
          placeholder={placeholder}
          keyboardType={keyboardType || 'default'}
          secureTextEntry={!isPasswordVisible}
        />

        {/* Password toggle button */}
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setPasswordVisible(prev => !prev)}>
            <Text style={styles.toggleText}>{isPasswordVisible ? 'Hide' : 'Show'}</Text>
          </TouchableOpacity>
        )}

        {/* Suffix Icon */}
        {suffixIcon && (
          <TouchableOpacity onPress={onPressSuffix}>
            <Image source={{ uri: suffixIcon }} style={styles.icon} />
          </TouchableOpacity>
        )}

        {/* Suffix Text */}
        {suffixText && <Text style={styles.suffixText}>{suffixText}</Text>}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

export default InputComponent;

const styles = StyleSheet.create({
  wrapper: { marginBottom: 20 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  input: { flex: 1, paddingVertical: 10, fontSize: 16 },
  inputError: { borderColor: 'yellow' },
  error: { color: 'yellow', marginTop: 5, fontSize: 12 },
  icon: { width: 20, height: 20, marginHorizontal: 5 },
  prefixText: { marginRight: 5, fontSize: 16 },
  suffixText: { marginLeft: 5, fontSize: 16 },
  toggleText: { marginLeft: 5, color: '#007AFF', fontWeight: '500' },
});
