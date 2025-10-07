// main/adapter/react-native/screens/employee/EmployeesScreen.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import MainLayout from '../../layouts/MainLayout';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import colors from '../../theme/colors';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { useFetchAllEmployeesPaginableWithFilters } from '../../hooks/employee/useFetchAllEmployeesPaginableWithFilters';
import { AppInput } from '../../components/common/AppInput';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import { Employee } from '@kaizten/aidel_core-typescript';
import { ListCard } from '../../components/list/ListCard';
import { PaginationFooter } from '../../components/list/PaginationFooter';
import { EmptyState } from '../../components/list/EmptyState';
import { ErrorState } from '../../components/list/ErrorState';

interface PaginationForm { pageSize: number; }

const EmployeesScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const language: 'es' | 'en' = i18n.language === 'es' ? 'es' : 'en';
  const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const { employees, refetch, totalElements, loading, error } =
    useFetchAllEmployeesPaginableWithFilters(page, size);

  // useForm<any> para que el Control sea compatible con FieldValues
  const { control: filterControl, watch: watchFilter } = useForm<any>({
    defaultValues: { name: '' },
  });

  const { watch: watchPagination } = useForm<PaginationForm>({
    defaultValues: { pageSize: 10 },
  });

  const pageSize = watchPagination('pageSize');
  const filters = watchFilter();

  useEffect(() => {
    if (pageSize && pageSize !== size) {
      setSize(pageSize);
      setPage(0);
    }
  }, [pageSize]);

  useEffect(() => {
    setPage(0);
  }, [filters?.name]);

  const hasPrev = page > 0;
  const hasNext = (totalElements ?? 0) > (page + 1) * size;

  const listHeader = useMemo(
    () => (
      <View style={styles.headerContainer}>
        <Text style={formStyles.title}>{t('employeeList')}</Text>
        <AppInput name="name" placeholder={t('name')} control={filterControl} />
      </View>
    ),
    [filterControl, t]
  );

  const listFooter = useMemo(
    () => (
      <PaginationFooter
        disabledPrev={!hasPrev}
        disabledNext={!hasNext}
        onPrev={() => setPage(p => Math.max(0, p - 1))}
        onNext={() => setPage(p => p + 1)}
        loading={loading}
      />
    ),
    [hasPrev, hasNext, loading]
  );

  const renderItem = ({ item }: { item: Employee }) => {
    const id = item.getId().getValue();
    const name = item.getName().getValue();
    const surname1 = item.getSurname1?.().getValue?.() ?? '';

    return (
      <ListCard
        title={`${name} ${surname1}`.trim()}
        // Sin subtitle (getCreatedAt no existe en Employee)
        onPress={() => navigation.navigate('EmployeeRead', { employeeId: id })}
      />
    );
  };

  if (loading && (employees?.length ?? 0) === 0) {
    return (
      <View style={loadingScreenStyles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('loadingData')}</Text>
      </View>
    );
  }
  if (error) return <ErrorState message={error} />;

  return (
    <MainLayout>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={employees}
        keyExtractor={(e: Employee) => e.getId().getValue()}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ListFooterComponent={listFooter}
        ListEmptyComponent={!loading ? <EmptyState message={t('noResults')} /> : null}
        onRefresh={() => refetch?.()}
        refreshing={loading}
      />
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  list: { backgroundColor: colors.role.background },
  listContent: { padding: 16 },
  headerContainer: { marginBottom: 12 },
});

export default EmployeesScreen;
