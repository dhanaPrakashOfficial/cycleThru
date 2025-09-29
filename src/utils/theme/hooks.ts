import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';

export const useTheme = () => useContext(ThemeContext);

// convenience hooks
export const useColors = () => useTheme().colors;
export const usePrimaryColor = () => useTheme().colors.primary;
export const useBackgroundColor = () => useTheme().colors.background;
export const useTextColor = () => useTheme().colors.text;
