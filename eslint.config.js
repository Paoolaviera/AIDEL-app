import globals from 'globals';
import eslintConfigKaizten from '@kaizten/eslint-config-kaizten';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: ['**/*.{js,mjs,cjs,ts,tsx}'],
  },
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  ...eslintConfigKaizten,
];
