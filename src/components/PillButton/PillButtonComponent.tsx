import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image, ActivityIndicator } from 'react-native';

const PillButtonComponent = ({
  title,
  type = 'filled',        // 'filled' or 'outlined'
  fillColor = '#007AFF',   // for filled button
  outlineColor = '#007AFF',// for outlined button
  textColor,
  prefixIcon,
  suffixIcon,
  onPress,
  disabled = false,
  loading = false,
  style,
}) => {
  const isFilled = type === 'filled';

  const buttonStyles = [
    styles.button,
    isFilled
      ? { backgroundColor: disabled ? '#ccc' : fillColor, borderWidth: 0 }
      : {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: disabled ? '#ccc' : outlineColor,
        },
    style,
  ];

  const textStyles = [
    styles.text,
    {
      color: textColor
        ? textColor
        : isFilled
        ? '#fff'
        : disabled
        ? '#ccc'
        : outlineColor,
    },
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {prefixIcon && !loading && (
          <Image source={{ uri: prefixIcon }} style={styles.icon} />
        )}

        {loading ? (
          <ActivityIndicator color={isFilled ? '#fff' : outlineColor} />
        ) : (
          <Text style={textStyles}>{title}</Text>
        )}

        {suffixIcon && !loading && (
          <Image source={{ uri: suffixIcon }} style={styles.icon} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default PillButtonComponent;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50, // pill shape
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    marginHorizontal: 5,
  },
});
