// src/navigation/RootNavigator.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './AuthStack';
import OnboardingStack from './OnboardingStack';
import HomeStack from './HomeStack';
import WelcomeScreen from '../screens/WelcomeScreen';
import { getToken } from '../utils/secureStorage';

type AppStack = 'auth' | 'onboarding' | 'welcome' | 'home';

const RootNavigator = () => {
  const [stack, setStack] = useState<AppStack>('auth');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const token = await getToken();
      setStack(token ? 'home' : 'auth');
      setLoading(false);
    };
    init();
  }, []);

  if (loading) return null; // or splash screen

  return (
    <NavigationContainer>
      {stack === 'auth' && (
        <AuthStack
          onLoginSuccess={() => setStack('home')}
          onSignupSuccess={() => setStack('onboarding')}
        />
      )}
      {stack === 'onboarding' && <OnboardingStack onFinish={() => setStack('welcome')} />}
      {stack === 'welcome' && <WelcomeScreen onContinue={() => setStack('home')} />}
      {stack === 'home' && <HomeStack />}
    </NavigationContainer>
  );
};

export default RootNavigator;
