// main/adapter/react-native/theme/paper.ts
// Shim de tema para compatibilidad si algún componente esperaba "paper".
// NO depende de react-native-paper.

import colors from './colors';

export type PaperLikeTheme = {
  colors: {
    primary: string;
    background: string;
    surface: string;
    text: string;
    border: string;
    notification: string;
  };
};

const PaperTheme: PaperLikeTheme = {
  colors: {
    primary: colors.role.primary,
    background: colors.role.background,
    surface: colors.role.surface,
    text: colors.role.textPrimary,
    border: colors.role.border,
    notification: colors.role.accent,
  },
};

export default PaperTheme;
export { PaperTheme };
