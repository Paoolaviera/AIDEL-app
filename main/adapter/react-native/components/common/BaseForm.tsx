import React, { ReactNode } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { formStyles } from '../../styles/formStyles';

interface BaseFormProps {
  title?: string;
  loading?: boolean;
  children: ReactNode;
}

export const BaseForm: React.FC<BaseFormProps> = ({
  title,
  loading = false,
  children,
}) => {
  return (
    <View style={formStyles.container}>
      {title && <Text style={formStyles.title}>{title}</Text>}
      {children}
      {loading && (
        <ActivityIndicator style={formStyles.loadingIndicator} size="small" />
      )}
    </View>
  );
};
