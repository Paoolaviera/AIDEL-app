import { DefaultTheme, DarkTheme, Theme } from '@react-navigation/native';
import colors from './colors';

export const AidelTheme: Theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.role.primary,
    background: colors.role.background,
    card: colors.role.surface,
    text: colors.role.textPrimary,
    border: colors.role.border,
    notification: colors.role.accent,
  },
};

export const AidelDarkTheme: Theme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    primary: colors.brand.tertiary,
    background: '#0B1220',
    card: '#0F172A',
    text: '#E2E8F0',
    border: '#1F2937',
    notification: colors.brand.quaternary,
  },
};
