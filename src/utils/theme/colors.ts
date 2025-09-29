export interface ColorPalette {
  primary: string;
  background: string;
  text: string;
  secondary: string;
}

export const lightColors: ColorPalette = {
  primary: '#007AFF',
  background: '#fff',
  text: '#000',
  secondary: '#f0f0f0',
};

export const darkColors: ColorPalette = {
  primary: '#0A84FF',
  background: '#000',
  text: '#fff',
  secondary: '#121212',
};
