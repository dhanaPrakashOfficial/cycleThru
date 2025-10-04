import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Text,
  Image,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { useTheme } from '../../utils/theme';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { cycleThru } from '../../assets';
import PillButtonComponent from '../../components/PillButton';
import { showSnackbar } from '../../components/Snackbar/slice';
import { typography } from '../../utils/theme/typography';
import AppBar from '../../components/AppBar/index';
import { changeStack, resetTo } from '../../navigation/NavigationService';
import { ROUTES } from '../../navigation/routes';

const OTPScreen = ({ route, navigation }: any) => {
  const { phone } = route.params; // ✅ phone passed from AuthScreen
  const { colors, typography } = useTheme();
  const dispatch = useDispatch();

  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<Array<TextInput | null>>([]);

  // Handle input changes
  const handleChange = (text: string, index: number) => {
    if (/^\d?$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (text && index < 3) inputs.current[index + 1]?.focus();
      if (index === 3 && text) Keyboard.dismiss();
    }
  };

  // Handle OTP verification
  const handleVerifyOTP = async () => {
    const otpValue = otp.join('');

    if (otpValue.length < 4) {
      dispatch(
        showSnackbar({
          message: 'Please enter all 4 digits',
          type: 'warning',
          icon: '⚠️',
        }),
      );
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      dispatch(
        showSnackbar({
          message: 'OTP Verified Successfully 🎉',
          type: 'success',
          icon: '✅',
        }),
      );
  changeStack('Onboarding');
    }, 1500);
  };

  const handleResend = () => {
    dispatch(
      showSnackbar({
        message: 'OTP resent successfully!',
        type: 'info',
        icon: '🔁',
      }),
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          {/* ✅ App Bar */}
          <AppBar
            title="OTP Verification"
            leftIcon={cycleThru.Icons.logo_cycleThru}
            onLeftPress={() => navigation.goBack()}
            rightIcon={cycleThru.Icons.help}
            onRightPress={() => console.log('Help pressed')}
          />

          {/* ✅ Logo */}
          <View style={styles.logoWrapper}>
            <Image
              source={cycleThru.Icons.logo_cycleThru}
              style={styles.logo}
            />
          </View>

          {/* ✅ Titles */}
          <Text style={[typography.title, styles.title, { color: colors.text }]}>
            Verify your OTP
          </Text>
          <Text
            style={[
              typography.subtitle,
              { color: colors.text, marginBottom: verticalScale(20) },
            ]}
          >
            Enter the 4-digit code sent to {phone}
          </Text>

          {/* ✅ OTP Inputs */}
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={ref => (inputs.current[index] = ref)}
                value={digit}
                onChangeText={text => handleChange(text, index)}
                keyboardType="numeric"
                maxLength={1}
                style={[
                  styles.otpInput,
                  {
                    borderColor: colors.textInputPlaceholder,
                    color: colors.text,
                  },
                ]}
                returnKeyType={index === 3 ? 'done' : 'next'}
                onSubmitEditing={() => {
                  if (index === 3) Keyboard.dismiss();
                  else inputs.current[index + 1]?.focus();
                }}
              />
            ))}
          </View>

          {/* ✅ Verify Button */}
          <PillButtonComponent
            title="Verify OTP"
            textColor={colors.black}
            btnType="filled"
            style={styles.verifyBtn}
            onPress={handleVerifyOTP}
            loading={loading}
            disabled={loading || otp.join('').length < 4}
          />

          {/* ✅ Resend OTP */}
          <Text
            style={[{ color: colors.primary }, styles.resend]}
            onPress={handleResend}
          >
            Resend OTP
          </Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  logoWrapper: {
    height: verticalScale(120),
    width: moderateScale(140),
    alignSelf: 'center',
    marginVertical: verticalScale(20),
  },
  logo: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
    alignSelf: 'center',
    marginVertical: verticalScale(20),
  },
  otpInput: {
    borderWidth: 1.5,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: moderateScale(20),
    width: moderateScale(50),
    height: moderateScale(50),
  },
  verifyBtn: {
    marginTop: moderateScale(20),
  },
  resend: {
    marginTop: verticalScale(25),
    textAlign: 'center',
    fontSize: moderateScale(14),
    textDecorationLine: 'underline',
  },
});
