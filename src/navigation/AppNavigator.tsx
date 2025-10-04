import React, { useRef } from 'react';
import { NavigationContainer, NavigationState } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { navigationRef } from './NavigationService';

// Screens / Navigators
import SplashScreen from '../screens/Splash';
import AuthNavigator from './AuthNavigator';
import OnboardingNavigator from './OnboardingNavigator';
import MainNavigator from './MainNavigator';
import { TransitionPresets } from './transitionConfig'; // ✅ Imported transitions

const Stack = createStackNavigator();

export default function AppNavigator() {
  const { isInitializing, initError } = useSelector(
    (state: RootState) => state.app
  );
  const { isAuthenticated, isOnboardingCompleted } = useSelector(
    (state: RootState) => state.auth
  );

  const routeNameRef = useRef<string | null>(null);

  const handleStateChange = (state?: NavigationState) => {
    const currentRouteName = state?.routes[state.index]?.name;
    if (routeNameRef.current !== currentRouteName) {
      console.log('🔄 Navigated to:', currentRouteName);
    }
    routeNameRef.current = currentRouteName ?? null;
  };

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        routeNameRef.current = 'Splash';
      }}
      onStateChange={handleStateChange}
    >
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          ...TransitionPresets.fade
        }}
      >
        {isInitializing ? (
          <Stack.Screen name="Splash" component={SplashScreen} />
        ) : initError ? (
          <Stack.Screen name="Error" component={() => <></>} />
        ) : !isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : !isOnboardingCompleted ? (
          <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
        ) : (
          <Stack.Screen name="Main" component={MainNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
