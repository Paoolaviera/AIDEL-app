import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';

import { ReadAssignmentService } from '@kaizten/aidel_core-typescript';
import { AssignmentHttpRepository } from '@/main/adapter/http/repository/assignment-http-repository';
import { useAuth } from '../../context/AuthContext';
import { useFetchEmployeeByUsername } from '../../hooks/employee/useFetchEmployeeByUsername';
import { KaiztenJWTPreferredUsername } from '@kaizten/kaizten-typescript';
import { useMemo } from 'react';

import {
  ScrollView,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import { AppInput } from '../../components/common/AppInput';

const UserProfileScreen: React.FC = () => {
  const { t } = useTranslation();
  const assignmentService = new ReadAssignmentService(
    new AssignmentHttpRepository()
  );
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  const { username } = useAuth();

  const user: KaiztenJWTPreferredUsername = useMemo(
    () => new KaiztenJWTPreferredUsername(username!),
    [username]
  );

  const { employee, loading, error, fetchEmployee } =
    useFetchEmployeeByUsername(user);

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
    <ScrollView style={formStyles.scrollView}>
      <View style={formStyles.container}>
        <Text style={formStyles.title}>{t('details')}</Text>
        <AppInput
          name="name"
          label={t('name')}
          externalValue={employee?.getName().getValue() || ''}
          editable={false}
        />
      </View>
    </ScrollView>
  );
};

export default UserProfileScreen;
