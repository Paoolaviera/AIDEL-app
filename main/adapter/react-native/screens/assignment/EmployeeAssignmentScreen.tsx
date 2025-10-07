import { useTranslation } from 'react-i18next';
import { KaiztenJWTPreferredUsername } from '@kaizten/kaizten-typescript';
import { useAuth } from '../../context/AuthContext';
import { useMemo } from 'react';
import { useFetchEmployeeByUsername } from '../../hooks/employee/useFetchEmployeeByUsername';
import { useFetchAssignmentByEmployee } from '../../hooks/assignment/useFetchAssignmentByEmployee';

import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { loadingScreenStyles } from '../../styles/formStyles';
import colors from '../../theme/colors';
import AssignmentDashboard from '../../components/AssignmentsDashboard';
import { Assignment } from '@kaizten/aidel_core-typescript';
import { TextLink } from '../../components/TextLink';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';

const EmployeeAssignmentScreen: React.FC = () => {
  const { t } = useTranslation();

  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const { username } = useAuth();
  const user: KaiztenJWTPreferredUsername = useMemo(
    () => new KaiztenJWTPreferredUsername(username!),
    [username]
  );

  const { employee, loading, error } = useFetchEmployeeByUsername(user);

  const employeeId = employee ? employee.getId() : undefined;
  const {
    assignments,
    loading: assignmentsLoading,
    error: assignmentsError,
  } = useFetchAssignmentByEmployee(employeeId);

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

  return (
    <View style={styles.container}>
      <AssignmentDashboard
        assignments={assignments || []}
        renderActions={(assignment: Assignment) => (
          <TextLink
            key={assignment.getId().getValue()}
            text={t('view')}
            onPress={() =>
              navigation.navigate('AssignmentRead', {
                assignmentId: assignment.getId().getValue(),
              })
            }
          />
        )}
      />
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
});

export default EmployeeAssignmentScreen;
