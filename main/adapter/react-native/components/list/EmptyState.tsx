// main/adapter/react-native/components/list/EmptyState.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../../theme/colors';
import { useTranslation } from 'react-i18next';

export const EmptyState: React.FC<{ message?: string }> = ({ message }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message ?? t('noResults')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: 24, alignItems: 'center' },
  text: { color: colors.role.textSecondary },
});
