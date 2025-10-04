export type ColorsType = {
  primary: string;
  secondary: string;

  text: string;
  textSecondary: string;
  textSelected: string;
  textInput: string;
  textInputBorder: string;
  textLight: string;
  textInputPlaceholder: string; // ✅ New reactive placeholder color

  background: string;
  backgroundSecondary: string;

  buttonDefault: string;
  buttonDisabled: string;

  red: string;
  white: string;
  black: string;
  blue: string;
  limeGreen: string;
  cadetBlue: string;

  /* Extended palette */
  nearBlack: string;
  nearBlackLight: string;
  nearBlackLighter: string;
  nearBlackLightest: string;

  border: string;
  borderSecondary: string;
  disabledButton: string;

  mobileBackground: string;
  mobileBackgroundDarker: string;
  watermark: string;

  phantomBlue: string;
  phantomBlueDark: string;
  phantomBlueDarkest: string;
  phantomBlueLight: string;
  phantomBlueLighter: string;
  phantomBlueLightest: string;
  phantomBlueLighterSecondary: string;

  aquaMenthe: string;

  cadetBlueDark: string;
  cadetBlueDarkest: string;
  cadetBlueLight: string;
  cadetBlueLightest: string;

  hover: string;
  lime: string;
  limeDarker: string;
  citron: string;
  citronDarker: string;

  orange: string;
  orangeDesaturated: string;

  blueGrey: string;
  blueGreyLight: string;

  searchBackground: string;
};

const baseColors = {
  primary: '#7ED957',
  secondary: '#0868AC',

  textSelected: '#FFFFFF',
  textInput: '#FFFFFF',
  textInputBorder: '#FFFFFF',
  textLight: '#606060',
  textInputPlaceholder: '#606060', // ✅ default for light mode

  buttonDefault: '#009AB6',
  buttonDisabled: '#DADADA',

  red: '#FF4F4F',
  white: '#FFFFFF',
  black: '#2C2B2B',
  blue: '#1A1A70',
  limeGreen: '#2FB708',
  cadetBlue: '#1AAAC4',

  /* Extended palette */
  nearBlack: '#2C2B2B',
  nearBlackLight: '#606060',
  nearBlackLighter: '#929292',
  nearBlackLightest: '#D9D9D9',

  border: '#DCDADA',
  borderSecondary: '#DAD8D8',
  disabledButton: '#EAEAEA',

  mobileBackground: '#F0F6F7',
  mobileBackgroundDarker: '#D9EAED',
  watermark: '#E6F0F2',

  phantomBlue: '#1A1A70',
  phantomBlueDark: '#262670',
  phantomBlueDarkest: '#0E0E53',
  phantomBlueLight: '#2D2D77',
  phantomBlueLighter: '#5E5E9A',
  phantomBlueLightest: '#BBBBD4',
  phantomBlueLighterSecondary: '#424292',

  aquaMenthe: '#5CFCD6',

  cadetBlueDark: '#009AB6',
  cadetBlueDarkest: '#187E90',
  cadetBlueLight: '#AFDEE8',
  cadetBlueLightest: '#DCEEF2',

  hover: 'rgba(26,170,196,0.1)',
  lime: '#2FB708',
  limeDarker: '#082400',
  citron: '#FFE300',
  citronDarker: '#837400',

  orange: '#FA5002',
  orangeDesaturated: '#FF4F4F',

  blueGrey: '#292A2F',
  blueGreyLight: '#333439',

  searchBackground: '#D7D7E2',
};

export const lightColors: ColorsType = {
  ...baseColors,
  background: '#F0F6F7',
  backgroundSecondary: '#FCFCFC',
  text: '#000000',
  textInput: '#000000',
  textSecondary: '#2C2B2B',
  textInputPlaceholder: '#606060', // ✅ darker gray placeholder in light mode
};

export const darkColors: ColorsType = {
  ...baseColors,
  background: '#000000',
  backgroundSecondary: '#121212',
  text: '#FFFFFF',
  textInput: '#ffffffff',
  textSecondary: '#AAAAAA',
  textInputPlaceholder: '#ffffffff', // ✅ lighter gray placeholder in dark mode
};
