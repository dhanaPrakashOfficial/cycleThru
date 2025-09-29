// src/navigation/AuthStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PhoneNumberScreen from '../screens/Auth/PhoneNumberScreen';
import OTPScreen from '../screens/Auth/OTPScreen';

type AuthStackParamList = {
  PhoneNumber: undefined;
  OTP: { phoneNumber: string; isSignup: boolean };
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

interface AuthStackProps {
  onLoginSuccess: () => void;
  onSignupSuccess: () => void;
}

const AuthStack = ({ onLoginSuccess, onSignupSuccess }: AuthStackProps) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
    <Stack.Screen name="OTP">
      {props => (
        <OTPScreen
          {...props}
          onLoginSuccess={onLoginSuccess}
          onSignupSuccess={onSignupSuccess}
        />
      )}
    </Stack.Screen>
  </Stack.Navigator>
);

export default AuthStack;
