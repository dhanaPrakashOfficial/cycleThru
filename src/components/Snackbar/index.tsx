// src/components/GlobalSnackbar.tsx
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { dequeueSnackbar, hideSnackbar, showSnackbar } from './slice';

const typeColors = {
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FFC107',
  info: '#2196F3',
};

const GlobalSnackbar = () => {
  const dispatch = useDispatch();
  const { current, visible } = useSelector((state: RootState) => state.snackbar);
  const translateY = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    if (visible && current) {
      // Slide in
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start();

      const timer = setTimeout(() => {
        // Slide out
        Animated.timing(translateY, {
          toValue: 100,
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          dispatch(hideSnackbar());
          dispatch(dequeueSnackbar());
        });
      }, current.duration || 3000);

      return () => clearTimeout(timer);
    }
  }, [visible, current]);

  if (!current) return null;

  const { message, type = 'info', icon = '', position = 'bottom' } = current;

  const positionStyle =
    position === 'top' ? { top: 40 } : { bottom: 40 };

  return (
    <Animated.View
      style={[
        styles.container,
        positionStyle,
        {
          backgroundColor: typeColors[type],
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={styles.row}>
        {icon ? <Text style={styles.icon}>{icon}</Text> : null}
        <Text style={styles.text}>{message}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    elevation: 4,
    zIndex: 9999,
    maxWidth: '90%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  text: {
    color: '#fff',
    fontSize: 15,
    flexShrink: 1,
  },
  icon: {
    color: '#fff',
    fontSize: 16,
  },
});

export default GlobalSnackbar;
