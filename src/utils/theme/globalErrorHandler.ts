// src/utils/setGlobalErrorHandlers.ts
import { Alert } from 'react-native';

export const setGlobalErrorHandlers = () => {
  ErrorUtils.setGlobalHandler((error, isFatal) => {
    console.log('Global JS Exception:', error);
    Alert.alert(
      'Unexpected Error',
      isFatal
        ? 'A fatal error occurred. Please restart the app.'
        : 'An unexpected error occurred.',
      [{ text: 'OK' }]
    );
  });

  // Handle unhandled promise rejections
  const rejectionHandler = (event: PromiseRejectionEvent) => {
    console.log('Unhandled Promise Rejection:', event.reason);
  };
  (globalThis as any).addEventListener?.('unhandledrejection', rejectionHandler);
};
