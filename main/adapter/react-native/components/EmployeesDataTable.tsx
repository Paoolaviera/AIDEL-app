import { Employee } from '@kaizten/aidel_core-typescript';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../types/mainRootStackParamList';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { formStyles, loadingScreenStyles } from '../styles/formStyles';
import { InteractiveList } from './common/InteractiveList';
import { TextLink } from './TextLink';
import { EmployeeFilterRequest } from '../types/employeeFilterRequest';
import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { AppInput } from './common/AppInput';
import colors from '../theme/colors';

interface EmployeesDataTableProps {
  employees: Employee[];
  totalElements: number;
  loading?: boolean;
  error?: string;
}

const EmployeesDataTable: React.FC<EmployeesDataTableProps> = ({
  employees,
  totalElements,
  loading,
  error,
}) => {
  const { t } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  // Filtros
  const {
    control: filterControl,
  } = useForm<EmployeeFilterRequest>({
    defaultValues: {
      name: '',
    },
  });

  // ⚠️ Control de paginación como any para casar con Control<FieldValues>
  const {
    control: paginationControl,
    watch: watchPagination,
  } = useForm<any>({
    defaultValues: {
      pageSize: 10,
    },
  });

  const pageSize = watchPagination('pageSize');

  useEffect(() => {
    if (pageSize && pageSize !== size) {
      setSize(pageSize);
      setPage(0);
    }
  }, [pageSize]);

  const filterFields = (
    <>
      <AppInput name="name" placeholder={t('name')} control={filterControl} />
    </>
  );

  if (loading) {
    return (
      <View style={loadingScreenStyles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('loadingData')}</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={loadingScreenStyles.center}>
        <Text style={loadingScreenStyles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <>
      <View style={styles.header}>
        <Text style={formStyles.title}>{t('employeeList')}</Text>
      </View>

      <InteractiveList
        data={employees}
        columnHeaders={[t('name'), t('actions')]}
        getColumns={employee => [
          employee.getName().getValue(),
          <View key={`actions-${employee.getId().getValue()}`}>
            <TextLink
              text={t('view')}
              onPress={() =>
                navigation.navigate('EmployeeRead', {
                  employeeId: employee.getId().getValue(),
                })
              }
            />
          </View>,
        ]}
        totalItems={totalElements}
        enablePagination
        currentPage={page}
        pageSize={size}
        onPageChange={newPage => setPage(newPage)}
        filterFields={filterFields}
        serverSidePagination
        control={paginationControl}
      />
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: colors.role.background,
  },
  container: {
    padding: 16,
    backgroundColor: colors.role.background,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.role.textSecondary,
    fontSize: 16,
    marginTop: 40,
  },
});

export default EmployeesDataTable;
