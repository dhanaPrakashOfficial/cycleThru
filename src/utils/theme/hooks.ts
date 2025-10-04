import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';

export const useTheme = () => useContext(ThemeContext);

// convenience hooks
export const useColors = () => useTheme().colors;
export const useTypography = () => useTheme().typography;

