import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Image,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
  ImageSourcePropType,
} from 'react-native';
import { useTheme } from '../../utils/theme';

type ButtonType = 'filled' | 'outlined' | 'text';

interface PillButtonProps {
  title: string;
  btnType?: ButtonType;

  fillColor?: string; // override for filled button
  outlineColor?: string; // override for outlined button
  textColor?: string; // override for text color

  prefixIcon?: ImageSourcePropType;
  suffixIcon?: ImageSourcePropType;

  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;

  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const PillButtonComponent: React.FC<PillButtonProps> = ({
  title,
  btnType = 'filled',
  fillColor,
  outlineColor,
  textColor,
  prefixIcon,
  suffixIcon,
  onPress,
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const { colors } = useTheme();

  const isFilled = btnType === 'filled';
  const isOutlined = btnType === 'outlined';
  const isText = btnType === 'text';

  // ---------------- BACKGROUND ----------------
  const backgroundColor =
    disabled && isFilled
      ? colors.buttonDisabled
      : isFilled
      ? fillColor || colors.primary
      : 'transparent';

  // ---------------- BORDER ----------------
  const borderColor =
    disabled && isOutlined
      ? colors.buttonDisabled
      : isOutlined
      ? outlineColor || colors.primary
      : 'transparent';

  // ---------------- TEXT COLOR ----------------
  const resolvedTextColor: string =
    textColor ||
    (disabled
      ? colors.nearBlackLighter
      : isFilled
      ? colors.text
      : outlineColor || colors.primary);

  // ---------------- STYLES ----------------
  const buttonStyles: StyleProp<ViewStyle> = [
    styles.button,
    {
      backgroundColor,
      borderColor,
      borderWidth: isOutlined ? 1.5 : 0,
      opacity: disabled ? 0.6 : 1,
    },
    style,
  ];

  const textStyles: StyleProp<TextStyle> = [
    styles.text,
    { color: resolvedTextColor },
    textStyle,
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
          <Image source={prefixIcon} style={styles.icon} />
        )}

        {loading ? (
          <ActivityIndicator color={resolvedTextColor} />
        ) : (
          <Text style={textStyles}>{title}</Text>
        )}

        {suffixIcon && !loading && (
          <Image source={suffixIcon} style={styles.icon} />
        )}
      </View>
    </TouchableOpacity>
  );
};

export default PillButtonComponent;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 50, // pill shape
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '100%',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    marginHorizontal: 6,
    resizeMode: 'contain',
  },
});
