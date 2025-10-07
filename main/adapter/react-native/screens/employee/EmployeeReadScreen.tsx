import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';

import { ReadAssignmentService } from '@kaizten/aidel_core-typescript';
import { AssignmentHttpRepository } from '@/main/adapter/http/repository/assignment-http-repository';
import { useAuth } from '../../context/AuthContext';
import { useFetchEmployeeByUsername } from '../../hooks/employee/useFetchEmployeeByUsername';
import {
  KaiztenJWTPreferredUsername,
  KaiztenUUID,
} from '@kaizten/kaizten-typescript';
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
import { useFetchEmployeeById } from '../../hooks/employee/useFetchEmployeeById';
import { TagList } from '../../components/common/TagList';

const EmployeeReadScreen = () => {
  const { t } = useTranslation();
  const assignmentService = new ReadAssignmentService(
    new AssignmentHttpRepository()
  );
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const route = useRoute<RouteProp<MainRootStackParamList, 'EmployeeRead'>>();
  const { employeeId } = route.params;
  const uuid = useMemo(() => new KaiztenUUID(employeeId), [employeeId]);

  const { employee, loading, error, fetchEmployee } =
    useFetchEmployeeById(uuid);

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
        <AppInput
          name="surname"
          label={t('surname')}
          externalValue={employee?.getSurname1().getValue() || ''}
          editable={false}
        />
        {/* {(employee?.getEmails()?.length ?? 0) > 0 ? (
					employee?.getEmails()?.map((emailObj: any, idx: number) => (
						<AppInput
							key={idx}
							name={`emails[${idx}]`}
							label={t('email', { count: 1 })}
							externalValue={emailObj.getValue ? emailObj.getValue() : emailObj}
							editable={false}
						/>
					))
				) : (
					<Text>{t('noEmailsAvailable')}</Text>
				)} */}

        <Text style={formStyles.label}>{t('competence', { count: 2 })}</Text>
        <TagList
          items={
            employee
              ?.getQualifications()
              ?.map(qualification => qualification.getName().getValue()) || []
          }
          labelPrefix="qualification"
        />
      </View>
    </ScrollView>
  );
};

export default EmployeeReadScreen;
