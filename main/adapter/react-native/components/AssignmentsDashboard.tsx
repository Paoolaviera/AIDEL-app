import React, { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { View, Text, StyleSheet } from 'react-native';
import { Assignment } from '@kaizten/aidel_core-typescript';
import { MainRootStackParamList } from './../types/mainRootStackParamList';
import { ShiftCalendar } from './ShiftCalendar';
import { useSelectedDate } from './../hooks/calendar/useSelectedDate';
import colors from './../theme/colors';
import { InteractiveList } from './common/InteractiveList';
import {
  filterAssignmentsByDate,
  formatHourOnly,
  sortAssignmentsByStartTime,
} from '@/utils/utils';

type ExtendedAssignment = Assignment & {
  startFormatted: string;
  endFormatted: string;
};

interface AssignmentDashboardProps {
  assignments: Assignment[];
  renderActions?: (assignment: Assignment) => React.ReactNode;
}

const AssignmentDashboard: React.FC<AssignmentDashboardProps> = ({
  assignments,
  renderActions,
}) => {
  const { t } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const { selectedDate, setSelectedDate } = useSelectedDate();

  const filteredAndSortedShifts: Assignment[] = sortAssignmentsByStartTime(
    filterAssignmentsByDate(assignments || [], selectedDate || '')
  );

  const columns = useMemo(
    () => [
      {
        key: t('name'),
        extractor: (assignment: ExtendedAssignment) =>
          assignment.getTask().getName().getValue(),
      },
      {
        key: t('start'),
        extractor: (assignment: ExtendedAssignment) =>
          assignment.startFormatted,
      },
      {
        key: t('end'),
        extractor: (assignment: ExtendedAssignment) => assignment.endFormatted,
      },
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      { key: t('actions'), extractor: (_assignment: ExtendedAssignment) => '' },
    ],
    [t]
  );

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

      {filteredAndSortedShifts.length > 0 ? (
        <InteractiveList
          data={filteredAndSortedShifts.map(assignment => ({
            assignment,
            startFormatted: formatHourOnly(assignment.getStartTime()),
            endFormatted: formatHourOnly(assignment.getEndTime()),
          }))}
          columnHeaders={columns.map(c => c.key)}
          getColumns={assignment => [
            assignment.assignment.getTask().getName().getValue(),
            assignment.startFormatted,
            assignment.endFormatted,
            renderActions ? renderActions(assignment.assignment) : null,
          ]}
          totalItems={filteredAndSortedShifts.length}
        />
      ) : (
        <Text style={styles.emptyText}>{t('noAssignmentsForThisDay')}</Text>
      )}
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
});

export default AssignmentDashboard;
