// src/navigation/OnboardingStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';

type OnboardingStackParamList = {
  Onboarding: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

interface OnboardingStackProps {
  onFinish: () => void;
}

const OnboardingStack = ({ onFinish }: OnboardingStackProps) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Onboarding">
      {props => <OnboardingScreen {...props} onFinish={onFinish} />}
    </Stack.Screen>
  </Stack.Navigator>
);

export default OnboardingStack;
