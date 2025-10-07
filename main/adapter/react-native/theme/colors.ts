// main/adapter/react-native/theme/colors.ts
const colors = {
  brand: {
    primary: '#0F3966',
    secondary: '#124E73',
    tertiary: '#049DBF',
    quaternary: '#04C4D9',
  },
  // escala neutral útil para grises y fondos
  neutral: {
    0:  '#FFFFFF',
    50: '#F8FAFC',
    100:'#F1F5F9',
    200:'#E2E8F0',
    300:'#CBD5E1',
    400:'#94A3B8',
    500:'#64748B',
    600:'#475569',
    700:'#334155',
    800:'#1E293B',
    900:'#0D0D0D',
  },
  // TOKENS DE ROL (usa siempre estos en componentes)
  role: {
    background:    '#FFFFFF',   // neutral.0
    backgroundAlt: '#F7FAFC',
    surface:       '#FFFFFF',   // neutral.0
    surfaceMuted:  '#F1F5F9',
    textPrimary:   '#0D0D0D',   // neutral.900
    textSecondary: '#475569',
    textInverse:   '#FFFFFF',   // neutral.0
    border:        '#E2E8F0',
    primary:       '#0F3966',   // brand.primary
    secondary:     '#124E73',   // brand.secondary
    accent:        '#049DBF',   // brand.tertiary
    info:          '#04C4D9',   // brand.quaternary
    success:       '#16A34A',
    warning:       '#F59E0B',
    danger:        '#DC2626',
    focus:         '#049DBF',   // brand.tertiary
  },
} as const;

export type Colors = typeof colors;
export default colors;
