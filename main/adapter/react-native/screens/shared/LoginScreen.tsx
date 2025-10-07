// main/adapter/react-native/screens/shared/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import colors from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';

const LoginScreen: React.FC = () => {
  const { t } = useTranslation();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    try {
      setSubmitting(true);
      setError(null);
      await login(username, password);
    } catch (e) {
      setError(t('messages.loginError'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('login')}</Text>

      <TextInput
        value={username}
        onChangeText={setUsername}
        placeholder={t('username')!}
        placeholderTextColor={colors.role.textSecondary}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder={t('password')!}
        placeholderTextColor={colors.role.textSecondary}
        style={styles.input}
        secureTextEntry
      />

      {!!error && <Text style={styles.errorText}>{error}</Text>}

      <TouchableOpacity style={styles.button} onPress={onSubmit} disabled={submitting}>
        {submitting ? (
          <ActivityIndicator color={colors.role.textInverse} />
        ) : (
          <Text style={styles.buttonText}>{t('enter')}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.role.background,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    color: colors.role.textPrimary,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    backgroundColor: colors.role.surface,
    color: colors.role.textPrimary,
    borderColor: colors.role.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  errorText: {
    color: colors.role.danger,
    marginBottom: 12,
  },
  button: {
    backgroundColor: colors.role.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.role.textInverse,
    fontWeight: '600',
    fontSize: 16,
  },
});

export default LoginScreen;
