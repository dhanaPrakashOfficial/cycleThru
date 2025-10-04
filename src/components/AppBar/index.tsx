import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ViewStyle,
  ImageSourcePropType,
} from 'react-native';
import { useTheme } from '../../utils/theme';
import { moderateScale, verticalScale } from 'react-native-size-matters';

interface AppBarProps {
  title: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  leftIcon?: ImageSourcePropType;
  rightIcon?: ImageSourcePropType;
  containerStyle?: ViewStyle;
}

const AppBar: React.FC<AppBarProps> = ({
  title,
  onLeftPress,
  onRightPress,
  leftIcon,
  rightIcon,
  containerStyle,
}) => {
  const { colors, typography } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
        containerStyle,
      ]}
    >
      {/* Left Button */}
      <TouchableOpacity
        onPress={onLeftPress}
        disabled={!onLeftPress}
        style={styles.iconWrapper}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        {leftIcon && (
          <Image source={leftIcon} style={[styles.icon, { tintColor: colors.text }]} />
        )}
      </TouchableOpacity>

      {/* Title */}
      <Text
        style={[typography.title, styles.title, { color: colors.text }]}
        numberOfLines={1}
      >
        {title}
      </Text>

      {/* Right Button */}
      <TouchableOpacity
        onPress={onRightPress}
        disabled={!onRightPress}
        style={styles.iconWrapper}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        {rightIcon && (
          <Image source={rightIcon} style={[styles.icon, { tintColor: colors.text }]} />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default AppBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: verticalScale(56),
    paddingHorizontal: moderateScale(16),
    borderBottomWidth: 0.5,
  },
  iconWrapper: {
    width: moderateScale(40),
    height: moderateScale(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: moderateScale(22),
    height: moderateScale(22),
    resizeMode: 'contain',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '600',
    fontSize: moderateScale(18),
  },
});
