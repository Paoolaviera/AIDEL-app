// main/adapter/react-native/components/list/PaginationFooter.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from '../../components/Button';
import { useTranslation } from 'react-i18next';

type Props = {
  disabledPrev: boolean;
  disabledNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  loading?: boolean;
};

export const PaginationFooter: React.FC<Props> = ({
  disabledPrev,
  disabledNext,
  onPrev,
  onNext,
  loading = false,
}) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Button
        title={t('prev')}
        onPress={onPrev}
        // tu Button usa "disable" (no "disabled")
        disable={disabledPrev || loading}
      />
      <View style={{ width: 12 }} />
      <Button
        title={t('next')}
        onPress={onNext}
        disable={disabledNext || loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 12,
  },
});

export default PaginationFooter;
