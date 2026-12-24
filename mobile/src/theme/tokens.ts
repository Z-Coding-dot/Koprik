import { useTheme } from 'expo-router';
import { StyleSheet, type ViewStyle, type TextStyle, type ImageStyle } from 'react-native';

function palette(dark: boolean) {
  return {
    brand: '#078651',
    brandDeep: dark ? '#B5E5CA' : '#075B3C',
    brandSoft: dark ? '#19372A' : '#E7F4ED',
    canvasAlt: dark ? '#1C2821' : '#EDF0EC',
    goldSoft: dark ? '#332E22' : '#F5F1E8',
    coolSoft: dark ? '#202D31' : '#E8EEF0',
    errorSoft: dark ? '#392522' : '#F7EDEA',
    ink: dark ? '#F0F5F1' : '#17231E',
    secondary: dark ? '#B5C1B8' : '#63736A',
    muted: dark ? '#829087' : '#94A098',
    canvas: dark ? '#0D1511' : '#F7F8F5',
    surface: dark ? '#17221B' : '#FFFFFF',
    line: dark ? '#2A392F' : '#E9EDE9',
    coral: '#D96754',
    gold: '#C99535',
    success: '#3E8D64',
    warning: '#C38C2F',
    error: '#B9574A',
    glass: dark ? 'rgba(20,30,24,0.82)' : 'rgba(252,254,252,0.72)',
    glassEdge: dark ? 'rgba(70,90,76,0.72)' : 'rgba(255,255,255,0.82)',
  };
}

const lightColors = palette(false);
const darkColors = palette(true);
export function useColors() {
  return useTheme().dark ? darkColors : lightColors;
}

// Build each sheet once per palette. Native components receive only concrete color strings.
export function createThemedStyles<T extends Record<string, ViewStyle | TextStyle | ImageStyle>>(
  build: (colors: typeof lightColors) => T,
) {
  const light = StyleSheet.create(build(lightColors));
  const dark = StyleSheet.create(build(darkColors));
  return function useThemedStyles() {
    return useTheme().dark ? dark : light;
  };
}

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 22, xxl: 30 };
export const radius = { sm: 10, md: 16, lg: 22, pill: 999 };
export const typography = { caption: 9, small: 11, body: 13, title: 18, display: 28 };
export const motion = {
  fast: 160,
  standard: 240,
  gentle: 360,
  spring: { damping: 15, stiffness: 190 },
};
export const componentSize = {
  touch: 44,
  tabBar: 54,
  input: 50,
  avatarSmall: 32,
  avatar: 44,
  avatarLarge: 88,
};
export const elevation = {
  glass: {
    shadowColor: '#10271C',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.11,
    shadowRadius: 18,
    elevation: 12,
  },
  card: {
    shadowColor: '#173927',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
} as const;
