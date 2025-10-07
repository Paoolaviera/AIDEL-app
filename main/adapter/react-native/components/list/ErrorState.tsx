// main/adapter/react-native/components/list/ErrorState.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import { useTranslation } from 'react-i18next';

export const ErrorState: React.FC<{ message?: string }> = ({ message }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message ?? t('error')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: 24, alignItems: 'center' },
  text: { color: colors.role.danger },
});
