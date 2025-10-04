import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { ThemeProvider } from './utils/theme/ThemeProvider';
import AppNavigator from './navigation/AppNavigator';
import { AppErrorBoundary } from './components/AppErrorBoundry';
import GlobalSnackbar from './components/Snackbar';

export default function App() {
  return (
    <AppErrorBoundary>
    <Provider store={store}>
      <ThemeProvider>
        <SafeAreaProvider style={styles.container}>
          <AppNavigator />
          <GlobalSnackbar />
        </SafeAreaProvider>
      </ThemeProvider>
    </Provider>
    </AppErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
