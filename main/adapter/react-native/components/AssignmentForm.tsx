import { Assignment } from '@kaizten/aidel_core-typescript';
import { View, Text } from 'react-native';
import { formStyles } from '../styles/formStyles';
import { InputWithButton } from './common/InputWithButton';
import { AppInput } from './common/AppInput';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainRootStackParamList } from '../types/mainRootStackParamList';
import { dateTimeToString } from '@/utils/utils';
import EmployeesDataTable from './EmployeesDataTable';

interface AssignmentForm {
  assignment?: Assignment;
  editable?: boolean;
}

const AssignmentForm: React.FC<AssignmentForm> = ({
  assignment,
  editable = false,
}) => {
  const { t, i18n } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const language: 'es' | 'en' = i18n.language === 'es' ? 'es' : 'en';

  return (
    <View style={formStyles.container}>
      <Text style={formStyles.title}>{t('details')}</Text>

      {assignment?.getTask() && (
        <InputWithButton
          value={assignment.getTask().getName().getValue()}
          onPress={() => {
            navigation.navigate('TaskRead', {
              taskId: assignment.getTask().getId().getValue(),
            });
          }}
          label={t('task', { count: 1 })}
          buttonLabel={t('view')}
        />
      )}

      <AppInput
        name="endDateTime"
        label={t('endDateTime')}
        externalValue={
          assignment?.getEndTime()
            ? dateTimeToString(assignment.getEndTime(), language)
            : ''
        }
        editable={editable}
      />

      <AppInput
        name="endDateTime"
        label={t('endDateTime')}
        externalValue={
          assignment?.getEndTime()
            ? dateTimeToString(assignment.getEndTime(), language)
            : ''
        }
        editable={editable}
      />

      <AppInput
        name="status"
        label={t('status')}
        externalValue={
          assignment?.getStatus()
            ? t(assignment.getStatus().getValue().toLowerCase())
            : ''
        }
        editable={editable}
      />

      <EmployeesDataTable
        employees={assignment?.getEmployees() || []}
        totalElements={assignment?.getEmployees().length || 0}
        loading={false}
      />
    </View>
  );
};

export default AssignmentForm;
