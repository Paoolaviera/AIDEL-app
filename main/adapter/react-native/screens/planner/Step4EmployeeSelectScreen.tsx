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
import { EmployeeFilterRequest } from '../../types/employeeFilterRequest';
import { useForm } from 'react-hook-form';
import { useFetchAllEmployeesPaginableWithFilters } from '../../hooks/employee/useFetchAllEmployeesPaginableWithFilters';
import { AppInput } from '../../components/common/AppInput';
import { CreateForm } from '../../components/common/CreateForm';
import Toast from 'react-native-toast-message';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';

import { ListCard } from '../../components/list/ListCard';
import { PaginationFooter } from '../../components/list/PaginationFooter';
import { EmptyState } from '../../components/list/EmptyState';
import { ErrorState } from '../../components/list/ErrorState';

type Props = NativeStackScreenProps<PlannerStackParamList, 'Step4'>;

interface FormValues {
  userId: string;
  employeeIds: string[];
  pageSize: number;
}

export default function Step4EmployeeSelect({ navigation }: Props) {
  const { t } = useTranslation();
  const { setData } = useWizard();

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

  const [filters, setFilters] = useState<EmployeeFilterRequest>(watchFilter());

  const selectedEmployeeIdsRef = useRef<KaiztenUUID[]>([]);

  const {
    employees,
    refetch,
    totalElements,
    loading: employeesLoading,
    error: employeesError,
  } = useFetchAllEmployeesPaginableWithFilters(page, size /*, filters*/);

  const defaultValues = useMemo<FormValues>(
    () => ({ userId: '', employeeIds: [], pageSize: size }),
    [size]
  );

  const hasPrev = page > 0;
  const hasNext = (totalElements ?? 0) > (page + 1) * size;

  const handleAutoAssign = async () => {
    try {
      setData({ employees: selectedEmployeeIdsRef.current });
      navigation.navigate('Step5');
    } catch (error) {
      console.log(error);
      Toast.show({
        type: 'error',
        text1: t('employee.error.general'),
        text2: t('employee.messages.assignManyErrorMessage'),
      });
    }
  };

  const ListHeader = ({
    setValue,
  }: {
    setValue: (name: keyof FormValues, value: any) => void;
  }) => (
    <View style={styles.header}>
      <Text style={formStyles.title}>{t('employee.selectEmployees')}</Text>

      <AppInput
        name="name"
        placeholder={t('employee.field.name')}
        control={filterControl}
      />

      <Button
        title={t('employee.actions.search')}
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
        loading={employeesLoading}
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
      setValue('employeeIds', next);
      selectedEmployeeIdsRef.current = next.map(x => new KaiztenUUID(x));
    },
    [isSelected]
  );

  const renderEmployee = useCallback(
    (
      item: any,
      selectedIds: string[],
      setValue: (k: keyof FormValues, v: any) => void
    ) => {
      const id = item.getId().getValue();
      const title = item.getName().getValue();
      const subtitle = item.getSurname1?.()?.getValue
        ? `${item.getSurname1().getValue()}`
        : undefined;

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
    [isSelected, toggleSelect, t]
  );

  return (
    <View style={styles.container}>
      <CreateForm<FormValues>
        title={'Asignación de empleados'}
        submitLabel={t('next')}
        defaultValues={defaultValues}
        onSubmit={handleAutoAssign}
      >
        {({ setValue, watch }) => {
          const pageSize = watch('pageSize');
          const selectedIds = watch('employeeIds');

          useEffect(() => {
            if (pageSize && pageSize !== size) {
              setSize(pageSize);
              setPage(0);
            }
          }, [pageSize]);

          // Select all global sobre la página visible
          useEffect(() => {
            if (!employees) return;
            const pageIds = employees.map((e: any) => e.getId().getValue());
            if (selectMode === CheckboxSelectionType.GLOBAL) {
              if (isAllSelected) {
                const merged = Array.from(new Set([...selectedIds, ...pageIds]));
                setValue('employeeIds', merged);
                selectedEmployeeIdsRef.current = merged.map(x => new KaiztenUUID(x));
              } else {
                const filtered = selectedIds.filter(id => !pageIds.includes(id));
                setValue('employeeIds', filtered);
                selectedEmployeeIdsRef.current = filtered.map(x => new KaiztenUUID(x));
              }
            }
          }, [isAllSelected, selectMode, page, size, employees]);

          if (employeesError) return <ErrorState message={employeesError} />;

          return (
            <>
              <Text style={{ color: 'white', fontWeight: 'bold', marginBottom: 8 }}>
                {t('employee.selectEmployees')} ({totalElements} {t('employee')}) ({selectedIds.length}{' '}
                {t('selected')})
              </Text>

              <FlatList
                contentContainerStyle={{ padding: 16, paddingTop: 8 }}
                data={employees}
                keyExtractor={(e: any) => e.getId().getValue()}
                renderItem={({ item }) => renderEmployee(item, selectedIds, setValue)}
                ListHeaderComponent={<ListHeader setValue={setValue} />}
                ListFooterComponent={<ListFooter pageSize={pageSize} />}
                ListEmptyComponent={
                  !employeesLoading ? <EmptyState message={t('noResults')} /> : null
                }
                onRefresh={() => refetch?.()}
                refreshing={employeesLoading}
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
