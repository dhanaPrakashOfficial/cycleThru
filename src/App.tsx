// App.js
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, ThemeContext } from './utils/theme/ThemeProvider';
import AuthScreen from './screens/Auth/AuthScreen';
import { useContext } from 'react';
import OnboardingScreen from './screens/Onboarding/OnboardingScreen';

const AppContent = () => {
  return (
    <>
      <OnboardingScreen />
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider style={styles.container}>
        <AppContent />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
