import { Strings } from '../locales';

// ---------------- Icons ----------------
export const Icons = {
  logo_cycleThru: require('./icons/logo_cycleThru.png'),
  logo_google: require('./icons/logo_google.png'),
};

// ---------------- Images ----------------
export const Images = {
  // add images here later
};

// ---------------- Fonts ----------------

// Font Families
const ChillerFontFamily = {
  regular: 'chiller',
};

const InterFontFamily = {
  regular: 'Inter Regular',

  semiBold: 'Inter Semi Bold',
  bold: 'Inter Bold',
  extraBold: 'Inter Extra Bold',
};

export const Fonts = {
  chiller: ChillerFontFamily,
  inter: InterFontFamily,
};

export const cycleThru = {
  Images,
  Icons,
  Fonts,
  Strings,
};
