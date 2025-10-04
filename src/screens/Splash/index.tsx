import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { setAuthState } from '../Auth/authSlice';
import { startInit, finishInit, setInitError } from '../../store/appSlice';

export default function SplashScreen() {
  const dispatch = useDispatch();

  useEffect(() => {
    const initApp = async () => {
      try {
        dispatch(startInit());

        // simulate heavy startup jobs (10s)
        await new Promise((resolve) => setTimeout(resolve, 10));

        // fake local values for testing
        const hasCreds = false;
        const isOnboarded = true;

        dispatch(
          setAuthState({
            isAuthenticated: hasCreds,
            isOnboardingCompleted: isOnboarded,
            token: hasCreds ? 'fake-token' : null,
          })
        );

        dispatch(finishInit());
      } catch (err) {
        dispatch(setInitError('Initialization failed'));
      }
    };

    initApp();
  }, [dispatch]);

  return (
    <View style={styles.container}>
      <Text>Loading App...</Text>
      <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loader: { marginTop: 20 },
});
