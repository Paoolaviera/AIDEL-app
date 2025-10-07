import React from 'react';
import { BaseToast, ErrorToast } from 'react-native-toast-message';
import { StyleSheet } from 'react-native';
import type { BaseToastProps } from 'react-native-toast-message';

export const toastConfig = {
  success: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={[styles.base, styles.success]}
      contentContainerStyle={styles.content}
      text1Style={styles.text}
      text2Style={styles.textSecondary}
    />
  ),
  error: (props: BaseToastProps) => (
    <ErrorToast
      {...props}
      style={[styles.base, styles.error]}
      contentContainerStyle={styles.content}
      text1Style={styles.text}
      text2Style={styles.textSecondary}
    />
  ),
  info: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={[styles.base, styles.info]}
      contentContainerStyle={styles.content}
      text1Style={styles.text}
      text2Style={styles.textSecondary}
    />
  ),
  warning: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={[styles.base, styles.warning]}
      contentContainerStyle={styles.content}
      text1Style={styles.text}
      text2Style={styles.textSecondary}
    />
  ),
};

const styles = StyleSheet.create({
  base: {
    borderLeftWidth: 8,
    borderRadius: 10,
    paddingVertical: 10,
    elevation: 3,
  },
  content: {
    paddingHorizontal: 12,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  textSecondary: {
    fontSize: 14,
    color: 'white',
  },
  success: {
    backgroundColor: '#4CAF50',
    borderLeftColor: '#388E3C',
  },
  error: {
    backgroundColor: '#F44336',
    borderLeftColor: '#D32F2F',
  },
  warning: {
    backgroundColor: '#FF9800',
    borderLeftColor: '#F57C00',
  },
  info: {
    backgroundColor: '#03A9F4',
    borderLeftColor: '#0288D1',
  },
});
