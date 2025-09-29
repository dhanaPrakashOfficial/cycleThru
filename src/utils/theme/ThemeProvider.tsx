import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Appearance } from 'react-native';
import { lightColors, darkColors, ColorPalette } from './colors';

interface ThemeContextProps {
  colors: ColorPalette;
  mode: 'light' | 'dark';
}

export const ThemeContext = createContext<ThemeContextProps>({
  colors: lightColors,
  mode: 'light',
});

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [mode, setMode] = useState<ThemeContextProps['mode']>(Appearance.getColorScheme() || 'light');
  const colors = mode === 'dark' ? darkColors : lightColors;

  useEffect(() => {
    const listener = Appearance.addChangeListener(({ colorScheme }) => {
      setMode(colorScheme || 'light');
    });
    return () => listener.remove();
  }, []);

  return <ThemeContext.Provider value={{ colors, mode }}>{children}</ThemeContext.Provider>;
};
