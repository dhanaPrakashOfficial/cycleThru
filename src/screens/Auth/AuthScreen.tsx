import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
} from 'react-native';
import InputComponent from '../../components/InputComponent/InputComponent';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { useTheme } from '../../utils/theme';
import PillButtonComponent from '../../components/PillButton';
import { cycleThru } from '../../assets';
import { Text } from 'react-native-gesture-handler';
import { typography } from '../../utils/theme/typography';
import { ValidationError } from 'yup';
import { getOTP } from './api';
import { useDispatch, useSelector } from 'react-redux';
import {
  requestOtpFailure,
  requestOtpStart,
  requestOtpSuccess,
} from './authSlice';
import { showSnackbar } from '../../components/Snackbar/slice';
import OTPScreen from './OTPScreen';
import { ROUTES } from '../../navigation/routes';

const AuthScreen = ({ navigation }) => { // ✅ FIXED HERE
  const { colors, typography } = useTheme();
  const [phone, setPhone] = useState('');
  const [isPhoneValid, setIsPhoneValid] = useState(false);


  const dispatch = useDispatch();
  const { loading, otpSent, message, error } = useSelector(
    (state: any) => state.auth,
  );

  if (phone === '9999') {
  throw new Error('💥 Simulated crash for testing Error Boundary');
}

  const handleGetOTPBtn = async () => {
    Keyboard.dismiss();

    dispatch(requestOtpStart());

    try {
      const res = await getOTP(phone);

      if (res.success) {
        dispatch(requestOtpSuccess({ message: res.message }));
        dispatch(
          showSnackbar({
            message: res.message || 'OTP sent successfully!',
            type: 'success',
            icon: '✅',
            duration: 2500,
          }),
        );
navigation.navigate(ROUTES.OTP, { phone });
      } else {
        dispatch(requestOtpFailure(res.message));
        dispatch(
          showSnackbar({
            message: res.message || 'Failed to send OTP.',
            type: 'error',
            icon: '❌',
            duration: 3000,
          }),
        );
      }
    } catch (err: any) {
      const errorMsg = err?.message || 'Something went wrong';
      dispatch(requestOtpFailure(errorMsg));
      dispatch(
        showSnackbar({
          message: errorMsg,
          type: 'error',
          icon: '⚠️',
          duration: 3000,
        }),
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? verticalScale(100) : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View
          style={[styles.container, { backgroundColor: colors.background }]}
        >
          <View style={styles.logoWrapper}>
            <Image
              source={cycleThru.Icons.logo_cycleThru}
              style={styles.logo}
            />
          </View>

          <View style={styles.greetingsWrapper}>
            <Text
              style={[typography.title, styles.title, { color: colors.text }]}
            >
              {cycleThru.Strings.auth.title}
            </Text>
            <Text
              style={[
                typography.subtitle,
                styles.title,
                { color: colors.text },
              ]}
            >
              {cycleThru.Strings.auth.subtitle}
            </Text>
          </View>
          <View style={styles.inputContainer}>
            <InputComponent
              value={phone}
              onChangeText={setPhone}
              type="phone"
              placeholder={cycleThru.Strings.auth.phonePlaceholder}
              autoFocus={true}
              containerStyle={styles.textInput}
              onValidated={setIsPhoneValid}
            />

            {/* OTP Button */}
            <PillButtonComponent
              title={cycleThru.Strings.auth.getOtp}
              textColor={colors.black}
              btnType="filled"
              style={styles.getOTPBtn}
              onPress={handleGetOTPBtn}
              disabled={!isPhoneValid || loading}
              loading={loading}
            />

            <Text style={[{ color: colors.text }, styles.divider]}>
              {cycleThru.Strings.auth.or}
            </Text>

            <PillButtonComponent
              title={cycleThru.Strings.auth.continueWithGoogle}
              btnType="filled"
              fillColor={colors.white}
              textColor={colors.nearBlackLight}
              prefixIcon={cycleThru.Icons.logo_google}
              style={styles.getOTPBtn}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  inputContainer: {
    width: '100%',
  },
  logoWrapper: {
    height: verticalScale(130),
    width: moderateScale(150),
  },
  logo: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  greetingsWrapper: {
    alignItems: 'center',
  },
  title: {},
  textInput: {
    marginVertical: moderateScale(30),
  },
  divider: {
    marginVertical: verticalScale(20),
    textAlign: 'center',
  },
});
