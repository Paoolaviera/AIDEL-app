// main/adapter/react-native/screens/task/TasksScreen.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, View, Text, StyleSheet, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import colors from '../../theme/colors';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import { useFetchAllTasksPaginableWithFilters } from '../../hooks/task/useFetchAllTasksPaginableWithFilters';
import { AppInput } from '../../components/common/AppInput';
import { ListCard } from '../../components/list/ListCard';
import { PaginationFooter } from '../../components/list/PaginationFooter';
import { EmptyState } from '../../components/list/EmptyState';
import { ErrorState } from '../../components/list/ErrorState';
import { dateTimeToString } from '@/utils/utils';
import { toCamelCase } from '@kaizten/kaizten-typescript';

const TasksScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const language: 'es' | 'en' = i18n.language === 'es' ? 'es' : 'en';
  const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const { tasks, totalElements, loading, error, refetch } =
    useFetchAllTasksPaginableWithFilters(page, size);

  const { control: filterControl, watch: watchFilter } = useForm<any>({ defaultValues: { name: '' } });
  const filters = watchFilter();
  useEffect(() => { setPage(0); }, [filters?.name]);

  const hasPrev = page > 0;
  const hasNext = (totalElements ?? 0) > (page + 1) * size;

  const listHeader = useMemo(() => (
    <View style={styles.header}>
      <Text style={formStyles.title}>{t('taskList')}</Text>
      <AppInput name="name" placeholder={t('name')} control={filterControl} />
    </View>
  ), [filterControl, t]);

  const listFooter = useMemo(() => (
    <PaginationFooter
      disabledPrev={!hasPrev}
      disabledNext={!hasNext}
      onPrev={() => setPage(p => Math.max(0, p - 1))}
      onNext={() => setPage(p => p + 1)}
      loading={loading}
    />
  ), [hasPrev, hasNext, loading]);

  const renderItem = ({ item }: { item: any }) => {
    const id = item.getId().getValue();
    const title = item.getName().getValue();
    const status = item.getStatus ? t(toCamelCase(item.getStatus().getValue())) : '';

    const start = item.getStart?.() ? dateTimeToString(item.getStart(), language) : '';
    const end = item.getEnd?.() ? dateTimeToString(item.getEnd(), language) : '';

    const subtitle = [status && `${t('status')}: ${status}`, start && `${t('start')}: ${start}`, end && `${t('end')}: ${end}`]
      .filter(Boolean).join(' · ');

    return (
      <ListCard
        title={title}
        subtitle={subtitle}
        onPress={() => navigation.navigate('TaskRead', { taskId: id })}
      />
    );
  };

  if (loading && (tasks?.length ?? 0) === 0) {
    return (
      <View style={loadingScreenStyles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('loadingData')}</Text>
      </View>
    );
  }
  if (error) return <ErrorState message={error} />;

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ padding: 16 }}
      data={tasks}
      keyExtractor={(task: any) => task.getId().getValue()}
      renderItem={renderItem}
      ListHeaderComponent={listHeader}
      ListFooterComponent={listFooter}
      ListEmptyComponent={!loading ? <EmptyState message={t('noResults')} /> : null}
      onRefresh={() => refetch?.()}
      refreshing={loading}
    />
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: colors.role.background },
  header: { gap: 12, marginBottom: 8 },
});

export default TasksScreen;
