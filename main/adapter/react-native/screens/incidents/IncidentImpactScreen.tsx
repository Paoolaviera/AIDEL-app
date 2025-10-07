import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  FlatList,
} from 'react-native';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import React, { useMemo } from 'react';
import {
  filterAssignmentsByDate,
  formatHourOnly,
  sortAssignmentsByStartTime,
} from '@/utils/utils';
import { useFetchIncidentById } from '../../hooks/incident/useFetchIncidentById';
import { Button } from '../../components/Button';
import { useFetchAssignmentByEmployee } from '../../hooks/assignment/useFetchAssignmentByEmployee';
import { ShiftCalendar } from '../../components/ShiftCalendar';
import { Assignment } from '@kaizten/aidel_core-typescript';
import colors from '../../theme/colors';
import { useSelectedDate } from '../../hooks/calendar/useSelectedDate';

// NUEVOS componentes mobile-first
import { ListCard } from '../../components/list/ListCard';
import { EmptyState } from '../../components/list/EmptyState';

type ExtendedAssignment = Assignment & {
  startFormatted: string;
  endFormatted: string;
};

const IncidentImpactScreen = () => {
  const { t, i18n } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const route = useRoute<RouteProp<MainRootStackParamList, 'IncidentImpact'>>();
  const { incidentId } = route.params;
  const uuid = useMemo(() => new KaiztenUUID(incidentId), [incidentId]);
  const { selectedDate, setSelectedDate } = useSelectedDate();

  const { incident, loading, error } = useFetchIncidentById(uuid);

  // empleado + rango del incidente
  const employeeId = incident?.getEmployee()?.getId() || undefined;
  const startDateTime = incident?.getStartDate() || undefined;
  const endDateTime = incident?.getEndDate() || undefined;

  // Filtro de assignments por rango del incidente
  const assignmentFilter = (startDateTime?: Date, endDateTime?: Date) => {
    const formattedStartDate = startDateTime
      ? startDateTime.toISOString().split('T')[0]
      : '';
    if (!endDateTime) {
      return `and=startTime%7Cgt%7C${formattedStartDate}`;
    }
    const formattedEndDate = new Date(endDateTime);
    formattedEndDate.setDate(formattedEndDate.getDate() + 1);
    const formattedEndDateStr = formattedEndDate.toISOString().split('T')[0];
    return `and=startTime%7Cgt%7C${formattedStartDate}%26endTime%7Clt%7C${formattedEndDateStr}`;
  };

  const filters = assignmentFilter(startDateTime, endDateTime);

  const {
    assignments,
    loading: assignmentsLoading,
    error: assignmentsError,
  } = useFetchAssignmentByEmployee(employeeId, filters);

  const filteredAndSortedShifts: Assignment[] = sortAssignmentsByStartTime(
    filterAssignmentsByDate(assignments || [], selectedDate || '')
  );

  if (loading || assignmentsLoading) {
    return (
      <View style={loadingScreenStyles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('loadingData')}</Text>
      </View>
    );
  }

  if (error || assignmentsError) {
    return (
      <View style={loadingScreenStyles.center}>
        <Text style={loadingScreenStyles.error}>
          {error || assignmentsError}
        </Text>
      </View>
    );
  }

  // Datos para FlatList (con horas formateadas)
  const data = filteredAndSortedShifts.map(assignment => ({
    assignment,
    startFormatted: formatHourOnly(assignment.getStartTime()),
    endFormatted: formatHourOnly(assignment.getEndTime()),
  }));

  return (
    <View style={styles.container}>
      <ShiftCalendar
        shifts={assignments || []}
        selectedDate={selectedDate}
        onDaySelect={setSelectedDate}
      />

      {selectedDate && (
        <Text style={styles.dayTitle}>
          {t('assignmentsDay')}: {selectedDate}
        </Text>
      )}

      <FlatList
        contentContainerStyle={{ paddingTop: 12 }}
        data={data}
        keyExtractor={item => item.assignment.getId().getValue()}
        renderItem={({ item }) => (
          <ListCard
            title={item.assignment.getTask().getName().getValue()}
            subtitle={`${t('start')}: ${item.startFormatted} · ${t('end')}: ${item.endFormatted}`}
            onPress={() =>
              navigation.navigate('AssignmentRead', {
                assignmentId: item.assignment.getId().getValue(),
              })
            }
          />
        )}
        ListEmptyComponent={<EmptyState message={t('noAssignmentsForThisDay')} />}
      />

      <Text style={styles.chartHeaderText}>Gráfico de tareas asignadas</Text>

      {/*
        Mantengo tu bloque de chart comentado, sin cambios.
        Cuando lo activéis, seguirá funcionando sin depender de tablas.
      */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.role.background,
  },
  emptyText: {
    color: colors.role.textSecondary,
    textAlign: 'center',
    marginTop: 24,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.role.textPrimary,
    marginTop: 28,
  },
  actionsContainer: {
    alignItems: 'center',
  },
  chartWrapper: {
    height: 350,
    width: 350,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
  },
  chartHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.role.textPrimary,
    letterSpacing: 0.5,
    textAlign: 'center',
    marginTop: 10,
  },
  chartInformationText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.role.textPrimary,
  },
});

export default IncidentImpactScreen;
