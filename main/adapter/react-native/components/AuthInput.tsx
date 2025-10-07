import React from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';
import colors from '../theme/colors';

type Props = TextInputProps & {
  label?: string;
  errorText?: string;
};

const AuthInput: React.FC<Props> = ({ label, errorText, style, ...rest }) => {
  const hasError = Boolean(errorText);

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TextInput
        style={[styles.input, hasError && styles.inputError, style]}
        placeholderTextColor={colors.role.textSecondary}
        {...rest}
      />

      {hasError ? <Text style={styles.error}>{errorText}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%' },
  label: {
    color: colors.role.textPrimary,
    marginBottom: 6,
    fontSize: 14,
  },
  input: {
    backgroundColor: colors.role.surface,   // antes: inputBackground
    color: colors.role.textPrimary,
    borderColor: colors.role.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  inputError: {
    borderColor: colors.role.danger,
  },
  error: {
    color: colors.role.danger,
    marginTop: 6,
    fontSize: 12,
  },
});

export default AuthInput;
