import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { navigationRef } from '../../navigation/NavigationService';
export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message?: string }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: any) {
    console.log('React render error:', error, info);
  }

  handleGoHome = () => {
    const nav = navigationRef.current;

    if (nav && nav.getRootState()) {
      try {
        // ✅ Pop to the first screen of the *current* navigation stack
        nav.dispatch({
          ...nav.getRootState(),
          type: 'POP_TO_TOP',
        });

        this.setState({ hasError: false, message: undefined });
        console.log('✅ Navigated to the root screen of the current stack');
        return;
      } catch (e) {
        console.warn('Navigation dispatch failed:', e);
      }
    } else {
      console.warn('Navigation not ready yet — ignoring back to home');
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.center}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.sub}>{this.state.message}</Text>
          <Button title="Back to Home" onPress={this.handleGoHome} />
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  sub: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
});
