// src/navigation/NavigationService.ts
import {
  NavigationContainerRef,
  StackActions,
  CommonActions,
} from '@react-navigation/native';
import * as React from 'react';

/**
 * Create a top-level ref for NavigationContainer
 * (this lets you navigate globally — even outside React components)
 */
export const navigationRef = React.createRef<NavigationContainerRef<any>>();

/**
 * ✅ Safe navigation helper
 */
export function navigate(name: string, params?: Record<string, any>) {
  if (navigationRef.current?.isReady()) {
    navigationRef.current.navigate(name as never, params as never);
  } else {
    console.warn('⚠️ Navigation not ready. Cannot navigate to:', name);
  }
}

/**
 * ✅ Replace current route
 */
export function replace(name: string, params?: Record<string, any>) {
  if (navigationRef.current?.isReady()) {
    navigationRef.current.dispatch(StackActions.replace(name, params));
  } else {
    console.warn('⚠️ Navigation not ready. Cannot replace route:', name);
  }
}

/**
 * ✅ Go back (only if available)
 */
export function goBack() {
  if (navigationRef.current?.canGoBack()) {
    navigationRef.current.goBack();
  } else {
    console.warn('⚠️ Cannot go back — no routes in history.');
  }
}

/**
 * ✅ Reset navigation stack
 * Typically used after login/logout.
 */
export function resetTo(name: string, params?: Record<string, any>) {
  if (!navigationRef.current?.isReady()) {
    console.warn('⚠️ Navigation not ready. Cannot reset.');
    return;
  }

  navigationRef.current.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name, params }],
    }),
  );
  console.log(`🧭 Stack reset to: ${name}`);
}

/**
 * ✅ Change between major navigators
 * For switching from Auth → Onboarding → Main, etc.
 */
export function changeStack(stackName: 'Auth' | 'Onboarding' | 'Main') {
  if (!navigationRef.current?.isReady()) {
    console.warn('⚠️ Navigation not ready. Cannot change stack.');
    return;
  }

  navigationRef.current.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: stackName }],
    }),
  );
  console.log(`🪄 Changed navigation stack to: ${stackName}`);
}

/**
 * 🧩 Optional typed stack names for safer imports
 */
export const NavigationStacks = {
  AUTH: 'Auth',
  ONBOARDING: 'Onboarding',
  MAIN: 'Main',
} as const;
