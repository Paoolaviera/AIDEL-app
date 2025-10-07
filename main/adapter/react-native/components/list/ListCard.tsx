// main/adapter/react-native/components/list/ListCard.tsx
import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import colors from '@/main/adapter/react-native/theme/colors';

type Props = {
  title: string | React.ReactNode;
  subtitle?: string | React.ReactNode;
  onPress?: () => void;
  children?: React.ReactNode;
};

export const ListCard: React.FC<Props> = ({
  title,
  subtitle,
  onPress,
  children,
}) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.85}
    style={styles.touchable}
  >
    <Card style={styles.card} mode="elevated">
      <Card.Title
        title={title}
        subtitle={subtitle}
        titleStyle={styles.title}
        subtitleStyle={styles.subtitle}
      />
      {children ? <Card.Content style={styles.content}>{children}</Card.Content> : null}
    </Card>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  touchable: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  card: {
    backgroundColor: colors.role.surface,
    borderRadius: 12,
    borderColor: colors.role.border,
    borderWidth: StyleSheet.hairlineWidth,
    shadowColor: colors.role.textPrimary,
    marginBottom: 12,
  },
  title: {
    color: colors.role.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    color: colors.role.textSecondary,
    fontSize: 14,
  },
  content: {
    backgroundColor: colors.role.surfaceMuted,
  },
});
