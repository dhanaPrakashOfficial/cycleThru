import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { useKeyboardHandler } from 'react-native-keyboard-controller';

import PillButtonComponent from '../../components/PillButton';
import InputComponent from '../../components/InputComponent/InputComponent';
import { useTheme } from '../../utils/theme';
import { cycleThru } from '../../assets';

export default function AuthScreen({ navigation }: any) {
  const { colors, typography } = useTheme();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isValidPhone = /^\d{10}$/.test(phone);

  // keyboard hook
  const keyboard = useKeyboardHandler();

  const handleOTPBtn = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'OTP Sent Successfully ✅');
      navigation.navigate('OTP');
    }, 1500);
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingBottom: keyboard.height },
      ]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={styles.logoWrapper}>
          <Image
            source={cycleThru.Icons.logo_cycleThru}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Welcome Text */}
        <Text style={[typography.cycleThruH1, { color: colors.text }]}>
          {cycleThru.Strings.auth.title}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary }]}>
          {cycleThru.Strings.auth.subtitle}
        </Text>

        {/* Phone Input */}
        <InputComponent
          value={phone}
          onChangeText={setPhone}
          type="phone"
          placeholder="Phone Number"
          onError={(err) => setError(err)}
        />

        {/* Error message */}
        {error ? (
          <Text style={[styles.error, { color: colors.red }]}>{error}</Text>
        ) : null}

        {/* OTP Button */}
        <PillButtonComponent
          title={cycleThru.Strings.auth.getOtp}
          onPress={handleOTPBtn}
          btnType="filled"
          disabled={!isValidPhone || loading}
          loading={loading}
          style={styles.getOTPBtn}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '10%',
  },
  container: {
    flex: 1,
  },
  logoWrapper: {
    height: moderateScale(200),
    width: moderateScale(200),
    marginBottom: moderateScale(20),
    alignSelf: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  getOTPBtn: {
    marginTop: moderateScale(20),
    width: '100%',
  },
  error: {
    marginTop: moderateScale(5),
    fontSize: moderateScale(12),
    alignSelf: 'flex-start',
  },
});
