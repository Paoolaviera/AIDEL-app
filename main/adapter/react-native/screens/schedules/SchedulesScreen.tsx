import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import colors from '../../theme/colors';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { AppInput } from '../../components/common/AppInput';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import { useFetchAllTasksKaiztenTaskPaginableWithFilters } from '../../hooks/task-kaizten-task/useFetchAllTasksKaiztenTaskPaginableWithFilters';
import { toCamelCase } from '@kaizten/kaizten-typescript';

import { ListCard } from '../../components/list/ListCard';
import { PaginationFooter } from '../../components/list/PaginationFooter';
import { EmptyState } from '../../components/list/EmptyState';
import { ErrorState } from '../../components/list/ErrorState';

interface PaginationForm { pageSize: number; }

const SchedulesScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const { tasks, refetch, totalElements, loading, error } =
    useFetchAllTasksKaiztenTaskPaginableWithFilters(page, size);

  // useForm<any> para compatibilidad con AppInput
  const { control: filterControl, watch: watchFilter } =
    useForm<any>({ defaultValues: { name: '' } });

  const { watch: watchPagination } =
    useForm<PaginationForm>({ defaultValues: { pageSize: 10 } });

  const pageSize = watchPagination('pageSize');
  const filters = watchFilter();

  useEffect(() => { if (pageSize && pageSize !== size) { setSize(pageSize); setPage(0); }}, [pageSize]);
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
    const status = t(toCamelCase(item.getStatus()?.getValue() ?? ''));
    return (
      <ListCard
        title={title}
        subtitle={`${t('status')}: ${status}`}
        onPress={() => navigation.navigate('ShowSchedule', { taskId: id })}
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
  header: { paddingBottom: 12 },
  container: { backgroundColor: colors.role.background },
  emptyText: {
    textAlign: 'center',
    color: colors.role.textSecondary,
    fontSize: 16,
    marginTop: 40,
  },
});

export default SchedulesScreen;
