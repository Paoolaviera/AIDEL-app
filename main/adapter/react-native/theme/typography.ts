// 🎨 AIDEL Typography Tokens
// Define escalas tipográficas y pesos coherentes con la marca.
// Usa estos valores en lugar de números sueltos en estilos.

const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    // 👇 si más adelante usas fuentes personalizadas (ej: Inter, Roboto):
    // regular: 'Inter-Regular',
    // medium: 'Inter-Medium',
    // bold: 'Inter-Bold',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
  },
  lineHeight: {
    tight: 1.2,
    base: 1.4,
    relaxed: 1.6,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    bold: '700',
  },
  letterSpacing: {
    tight: -0.2,
    normal: 0,
    wide: 0.2,
  },
  // Tokens específicos de uso común
  title: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 24,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 20,
  },
  body: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 18,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
} as const;

export type Typography = typeof typography;
export default typography;
