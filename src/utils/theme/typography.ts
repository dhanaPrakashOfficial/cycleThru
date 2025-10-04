import { TextStyle } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { cycleThru } from '../../assets';
import { useTheme } from './hooks';


// ---------------- Font Sizes ----------------
export type FontSizesType = {
  xxxs: number;
  xxs: number;
  xs: number;
  s: number;
  s13: number;
  m: number;
  m15: number;
  l: number;
  xl: number;
  xl19: number;
  xl20: number;
  xl21: number;
  xl22: number;
  xl23: number;
  xxl: number;
  xxl25: number;
  xxl27: number;
  xxxl: number;
  xxxl31: number;
  xxxl32: number;
  xxxl34: number;
  xxxl36: number;
  xxxxl: number;
  xxxl57: number;
  xxxl48: number;
  xl5: number;
  xl60: number;
  xl70: number;
  l17: number;
};

export const fontSizes: FontSizesType = {
  xxxs: scale(8),
  xxs: scale(10),
  xs: scale(11),
  s: scale(12),
  s13: scale(13),
  m: scale(14),
  m15: scale(15),
  l: scale(16),
  xl: scale(18),
  xl19: scale(19),
  xl20: scale(20),
  xl21: scale(21),
  xl22: scale(22),
  xl23: scale(23),
  xxl: scale(24),
  xxl25: scale(25),
  xxl27: scale(27),
  xxxl: scale(30),
  xxxl31: scale(31),
  xxxl32: scale(32),
  xxxl34: scale(34),
  xxxl36: scale(36),
  xxxxl: scale(40),
  xxxl57: scale(57.6),
  xxxl48: scale(48),
  xl5: scale(50),
  xl60: scale(60),
  xl70: scale(70),
  l17: scale(17),
};

// ---------------- Typography ----------------
export type TypographyType = {
  cycleThruH1: TextStyle;
  cycleThruH2: TextStyle;
  body: TextStyle;
  caption: TextStyle;

  // NEWLY ADDED
  textInputPlaceholder: TextStyle;
  textInput: TextStyle;
  textInputError: TextStyle;
  title: TextStyle;
  subtitle: TextStyle;
};

export const typography: TypographyType = {
  cycleThruH1: {
    fontFamily: cycleThru.Fonts.chiller.regular, // Creepy branding font
    fontSize: fontSizes.xxl, // bigger headline
    lineHeight: fontSizes.xxxl32,
  },

  cycleThruH2: {
    fontFamily: cycleThru.Fonts.inter.bold, // Inter Bold
    fontSize: fontSizes.xl20,
    lineHeight: fontSizes.xxl27,
  },

  body: {
    fontFamily: cycleThru.Fonts.inter.bold, // Default body
    fontSize: fontSizes.m,
    lineHeight: fontSizes.l17,
  },

  caption: {
    fontFamily: cycleThru.Fonts.inter.bold, // Small helper text
    fontSize: fontSizes.s,
    lineHeight: fontSizes.m,
  },

  // NEWLY ADDED
  textInputPlaceholder: {
    fontFamily: cycleThru.Fonts.inter.regular, // Small helper text
    fontSize: fontSizes.m,
  },

  textInput: {
    fontFamily: cycleThru.Fonts.inter.regular, // Small helper text
    fontSize: fontSizes.m,
    paddingVertical: verticalScale(10),
  },

  textInputError: {
    fontFamily: cycleThru.Fonts.inter.semiBold, // Small helper text
    fontSize: fontSizes.s,
    margin: moderateScale(5),
  },

  title: {
    fontFamily: cycleThru.Fonts.inter.semiBold, // Small helper text
    fontSize: fontSizes.xxl,
  },

  subtitle: {
    fontFamily: cycleThru.Fonts.inter.regular, // Small helper text
    fontSize: fontSizes.s,
  },

  

};
