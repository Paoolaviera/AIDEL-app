import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PlannerStackParamList } from '../../navigation/ManagerPlannerNavigator';
import { useTranslation } from 'react-i18next';
import { useWizard } from '../../context/WizardPlannerContext';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { formStyles } from '../../styles/formStyles';
import { Button } from '../../components/Button';
import colors from '../../theme/colors';
import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { CheckboxSelectionType } from '@/main/domain/enumerate/checkboxSelectionType';
import { TaskFilterRequest } from '../../types/taskFilterRequest';
import { useForm } from 'react-hook-form';
import { useFetchAllTasksPaginableWithFilters } from '../../hooks/task/useFetchAllTasksPaginableWithFilters';
import { AppInput } from '../../components/common/AppInput';
import { dateTimeToString } from '@/utils/utils';
import { CreateForm } from '../../components/common/CreateForm';
import Toast from 'react-native-toast-message';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';

import { ListCard } from '../../components/list/ListCard';
import { PaginationFooter } from '../../components/list/PaginationFooter';
import { EmptyState } from '../../components/list/EmptyState';
import { ErrorState } from '../../components/list/ErrorState';

type Props = NativeStackScreenProps<PlannerStackParamList, 'Step3'>;

interface FormValues {
  userId: string;
  taskIds: string[];
  pageSize: number;
}

export default function Step3TaskSelect({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const language: 'es' | 'en' = i18n.language === 'es' ? 'es' : 'en';
  const { setData, data } = useWizard();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const [selectMode, setSelectMode] = useState<CheckboxSelectionType>(
    CheckboxSelectionType.PAGE
  );
  const [isAllSelected, setIsAllSelected] = useState(false);
  const toggleIsAllSelected = () => setIsAllSelected(prev => !prev);

  // useForm<any> para compatibilidad con AppInput
  const {
    control: filterControl,
    handleSubmit: handleFilterSubmit,
    watch: watchFilter,
  } = useForm<any>({ defaultValues: { name: '' } });

  const [filters, setFilters] = useState<TaskFilterRequest>(watchFilter());

  const selectedTaskIdsRef = useRef<KaiztenUUID[]>([]);

  const taskFilter = (start: Date, end: Date) => {
    const formattedStartDate = start ? start.toISOString().split('T')[0] : '';
    if (!end) return `and=startTime%7Cgt%7C${formattedStartDate}`;
    const formattedEndDate = new Date(end);
    formattedEndDate.setDate(formattedEndDate.getDate() + 1);
    const formattedEndDateStr = formattedEndDate.toISOString().split('T')[0];
    return `and=minStartTime%7Cgt%7C${formattedStartDate}%26maxEndTime%7Clt%7C${formattedEndDateStr}`;
  };
  const filter = taskFilter(data.dateRange.start, data.dateRange.end);

  const {
    tasks,
    refetch,
    totalElements,
    loading: tasksLoading,
    error: tasksError,
  } = useFetchAllTasksPaginableWithFilters(page, size, filter);

  const defaultValues = useMemo<FormValues>(
    () => ({ userId: '', taskIds: [], pageSize: size }),
    [size]
  );

  const handleAutoAssign = async () => {
    try {
      setData({ tasks: selectedTaskIdsRef.current });
      navigation.navigate('Step4');
    } catch (error) {
      console.log(error);
      Toast.show({
        type: 'error',
        text1: t('task.error.general'),
        text2: t('task.messages.assignManyErrorMessage'),
      });
    }
  };

  const hasPrev = page > 0;
  const hasNext = (totalElements ?? 0) > (page + 1) * size;

  const ListHeader = ({ setValue }: { setValue: (name: keyof FormValues, value: any) => void }) => (
    <View style={styles.header}>
      <Text style={formStyles.title}>{t('task.selectTasks')}</Text>

      <AppInput
        name="name"
        placeholder={t('task.field.name')}
        control={filterControl}
      />

      <Button
        title={t('task.actions.search')}
        onPress={handleFilterSubmit(newFilters => {
          setFilters(newFilters);
          setPage(0);
        })}
      />

      <View style={styles.selectionBar}>
        <Button
          title={
            selectMode === CheckboxSelectionType.GLOBAL
              ? t('selectModeGlobal')
              : t('selectModePage')
          }
          onPress={() =>
            setSelectMode(m =>
              m === CheckboxSelectionType.GLOBAL
                ? CheckboxSelectionType.PAGE
                : CheckboxSelectionType.GLOBAL
            )
          }
        />
        <View style={{ width: 8 }} />
        <Button
          title={isAllSelected ? t('unselectAll') : t('selectAll')}
          onPress={toggleIsAllSelected}
        />
      </View>
    </View>
  );

  const ListFooter = ({ pageSize }: { pageSize: number }) => (
    <View style={{ paddingTop: 8 }}>
      <PaginationFooter
        disabledPrev={!hasPrev}
        disabledNext={!hasNext}
        onPrev={() => setPage(p => Math.max(0, p - 1))}
        onNext={() => setPage(p => p + 1)}
        loading={tasksLoading}
      />
    </View>
  );

  const isSelected = useCallback(
    (id: string, selectedIds: string[]) => selectedIds.includes(id),
    []
  );

  const toggleSelect = useCallback(
    (
      id: string,
      selectedIds: string[],
      setValue: (k: keyof FormValues, v: any) => void
    ) => {
      let next = selectedIds;
      if (isSelected(id, selectedIds)) {
        next = selectedIds.filter(x => x !== id);
      } else {
        next = [...selectedIds, id];
      }
      setValue('taskIds', next);
      selectedTaskIdsRef.current = next.map(x => new KaiztenUUID(x));
    },
    [isSelected]
  );

  const renderTask = useCallback(
    (
      item: any,
      selectedIds: string[],
      setValue: (k: keyof FormValues, v: any) => void
    ) => {
      const id = item.getId().getValue();
      const title = item.getName().getValue();
      const subtitle =
        `${t('start')}: ${dateTimeToString(item.getMinStartTime(), language)} · ` +
        `${t('end')}: ${dateTimeToString(item.getMaxEndTime(), language)}`;

      const selected = isSelected(id, selectedIds);

      return (
        <ListCard
          title={title}
          subtitle={subtitle}
          onPress={() => toggleSelect(id, selectedIds, setValue)}
        >
          <View style={styles.cardBadgeRow}>
            <View style={[styles.checkbox, selected && styles.checkboxChecked]} />
            <Text style={styles.badgeText}>
              {selected ? t('selected') : t('tapToSelect')}
            </Text>
          </View>
        </ListCard>
      );
    },
    [language, t, isSelected, toggleSelect]
  );

  return (
    <View style={styles.container}>
      <CreateForm<FormValues>
        title={'Asignación de tareas'}
        submitLabel={t('next')}
        defaultValues={defaultValues}
        onSubmit={handleAutoAssign}
      >
        {({ setValue, watch }) => {
          const pageSize = watch('pageSize');
          const selectedIds = watch('taskIds');

          useEffect(() => {
            if (pageSize && pageSize !== size) {
              setSize(pageSize);
              setPage(0);
            }
          }, [pageSize]);

          // Select all global sobre la página visible
          useEffect(() => {
            if (!tasks) return;
            const pageIds = tasks.map((t: any) => t.getId().getValue());
            if (selectMode === CheckboxSelectionType.GLOBAL) {
              if (isAllSelected) {
                const merged = Array.from(new Set([...selectedIds, ...pageIds]));
                setValue('taskIds', merged);
                selectedTaskIdsRef.current = merged.map(x => new KaiztenUUID(x));
              } else {
                const filtered = selectedIds.filter(id => !pageIds.includes(id));
                setValue('taskIds', filtered);
                selectedTaskIdsRef.current = filtered.map(x => new KaiztenUUID(x));
              }
            }
          }, [isAllSelected, selectMode, page, size, tasks]);

          if (tasksError) return <ErrorState message={tasksError} />;

          return (
            <>
              <Text style={{ color: 'white', fontWeight: 'bold', marginBottom: 8 }}>
                {t('task.selectTasks')} ({totalElements} {t('task')}) ({selectedIds.length}{' '}
                {t('selected')})
              </Text>

              <FlatList
                contentContainerStyle={{ padding: 16, paddingTop: 8 }}
                data={tasks}
                keyExtractor={(task: any) => task.getId().getValue()}
                renderItem={({ item }) => renderTask(item, selectedIds, setValue)}
                ListHeaderComponent={<ListHeader setValue={setValue} />}
                ListFooterComponent={<ListFooter pageSize={pageSize} />}
                ListEmptyComponent={!tasksLoading ? <EmptyState message={t('noResults')} /> : null}
                onRefresh={() => refetch?.()}
                refreshing={tasksLoading}
              />
            </>
          );
        }}
      </CreateForm>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.role.background,
    flex: 1,
  },
  header: {
    marginBottom: 8,
  },
  selectionBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardBadgeRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.role.textSecondary,
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: colors.role.primary,
    borderColor: colors.role.primary,
  },
  badgeText: {
    color: colors.role.textPrimary,
  },
});
