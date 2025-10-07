import { IncidentHttpRepository } from '@/main/adapter/http/repository/incident-http-repository';
import { ReadIncidentService } from '@kaizten/aidel_core-typescript';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import {
  KaiztenJWTPreferredUsername,
  toCamelCase,
} from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useFetchEmployeeByUsername } from '../../hooks/employee/useFetchEmployeeByUsername';
import { useFetchIncidentByEmployee } from '../../hooks/incident/useFetchIncidentByEmployee';
import { useForm } from 'react-hook-form';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import colors from '../../theme/colors';
import { AppInput } from '../../components/common/AppInput';
import { IncidentFilterRequest } from '../../types/incidentFilterRequest';
import { Button } from '../../components/Button';

import { ListCard } from '../../components/list/ListCard';
import { PaginationFooter } from '../../components/list/PaginationFooter';
import { EmptyState } from '../../components/list/EmptyState';
import { ErrorState } from '../../components/list/ErrorState';

interface PaginationForm { pageSize: number; }

const EmployeeIncidentScreen = () => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const language: 'es' | 'en' = i18n.language === 'es' ? 'es' : 'en';

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const { username } = useAuth();
  const user: KaiztenJWTPreferredUsername = useMemo(
    () => new KaiztenJWTPreferredUsername(username!),
    [username]
  );

  const { employee, loading, error } = useFetchEmployeeByUsername(user);

  const {
    incidents,
    loading: incidentsLoading,
    error: incidentsError,
    fetchIncidents,
    totalElements,
  } = useFetchIncidentByEmployee(employee?.getId(), page, size);

  // useForm<any> para compatibilidad con AppInput
  const { control: filterControl, watch: watchFilter } =
    useForm<any>({ defaultValues: { type: '' } });

  const filters = watchFilter();

  useEffect(() => { setPage(0); }, [filters?.type]);

  const hasPrev = page > 0;
  const hasNext = (totalElements ?? 0) > (page + 1) * size;

  const listHeader = (
    <View style={styles.header}>
      <Text style={formStyles.title}>{t('incidentList')}</Text>
      <AppInput name="type" placeholder={t('type')} control={filterControl} />
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Button title={t('addIncident')} onPress={() => navigation.navigate('IncidentCreate')} />
      </View>
    </View>
  );

  const listFooter = (
    <View style={{ paddingTop: 8 }}>
      <PaginationFooter
        disabledPrev={!hasPrev}
        disabledNext={!hasNext}
        onPrev={() => setPage(p => Math.max(0, p - 1))}
        onNext={() => setPage(p => p + 1)}
        loading={incidentsLoading}
      />
    </View>
  );

  const renderItem = ({ item }: { item: any }) => {
    const id = item.getId().getValue();
    const type = t(toCamelCase(item.getType().getValue()));
    const status = t(toCamelCase(item.getStatus().getValue()));
    return (
      <ListCard
        title={type}
        subtitle={`${t('status')}: ${status}`}
        onPress={() => navigation.navigate('IncidentRead', { incidentId: id })}
      />
    );
  };

  if (loading) {
    return (
      <View style={loadingScreenStyles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('loadingData')}</Text>
      </View>
    );
  }
  if (error) return <ErrorState message={error} />;
  if (incidentsError) return <ErrorState message={incidentsError} />;

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={{ padding: 16 }}
      data={incidents}
      keyExtractor={(incident: any) => incident.getId().getValue()}
      renderItem={renderItem}
      ListHeaderComponent={listHeader}
      ListFooterComponent={listFooter}
      ListEmptyComponent={!incidentsLoading ? <EmptyState message={t('noResults')} /> : null}
      onRefresh={() => fetchIncidents?.()}
      refreshing={incidentsLoading}
    />
  );
};

const styles = StyleSheet.create({
  header: { paddingBottom: 12 },
  container: { backgroundColor: colors.role.background },
});

export default EmployeeIncidentScreen;
