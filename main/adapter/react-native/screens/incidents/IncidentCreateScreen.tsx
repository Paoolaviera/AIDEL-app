import {
  IncidentCreateViewDataModel,
  IncidentTypeValues,
} from '@kaizten/aidel_core-typescript';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import { useAuth } from '../../context/AuthContext';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { loadingScreenStyles } from '../../styles/formStyles';
import { CreateForm } from '../../components/common/CreateForm';
import { AppInput } from '../../components/common/AppInput';
import colors from '../../theme/colors';
import { useDropdownOpen } from '../../hooks/shared/dropDownOpen/useDropdownOpen';
import { DropDownSingle } from '../../components/common/DropDownSingle';
import { FormInputPicker } from '../../components/common/FormInputPicker';
import {
  KaiztenJWTPreferredUsername,
  toCamelCase,
} from '@kaizten/kaizten-typescript';
import { FormTextArea } from '../../components/common/FormTextArea';
import { useFetchEmployeeByUsername } from '../../hooks/employee/useFetchEmployeeByUsername';
import { useMemo } from 'react';
import { useCreateIncident } from '../../hooks/incident/useCreateIncident';
import Toast from 'react-native-toast-message';

const getTypeItems = (t: any): { label: string; value: string }[] => [
  { label: t('sickLeave'), value: IncidentTypeValues.SICK_LEAVE },
  { label: t('lateArrival'), value: IncidentTypeValues.LATE_ARRIVAL },
];

const useIncidentUser = () => {
  const { username, isManager, isEmployee } = useAuth();
  const user = useMemo(
    () => (username ? new KaiztenJWTPreferredUsername(username) : undefined),
    [username]
  );
  return { isManager, isEmployee, username, user };
};

const IncidentCreateScreen = () => {
  const { t } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  const { isManager, isEmployee, username, user } = useIncidentUser();
  const { employee } = useFetchEmployeeByUsername(user!);
  const { createIncident } = useCreateIncident();

  const { open: typeOpen, setOpen: setTypeOpen } = useDropdownOpen(false);

  if (!isManager && !isEmployee) {
    return (
      <View style={loadingScreenStyles.center}>
        <Text style={loadingScreenStyles.error}>
          {t('messages.noPermissions')}
        </Text>
      </View>
    );
  }

  const onSubmit = async (data: any) => {
    if (isEmployee() && username && employee) {
      data.employee = employee.getId().getValue();
    }

    if (isEmployee() && !employee) {
      Toast.show({
        type: 'error',
        text1: t('error.errorOperation'),
        text2: t('messages.errorFetchEmployeeData'),
      });
      return;
    }

    const incident = IncidentCreateViewDataModel.toIncident(data, employee!);

    try {
      await createIncident(incident);
      Toast.show({
        type: 'success',
        text1: t('messages.successOperation'),
        text2: t('messages.successIncidentCreation'),
      });
      navigation.goBack();
    } catch (err) {
      console.error('Error creating incident:', err);
      Toast.show({
        type: 'error',
        text1: t('error.errorOperation'),
        text2: t('messages.errorIncidentCreation'),
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <CreateForm<any>
        title={t('addIncident')}
        submitLabel={t('submitIncident')}
        onSubmit={onSubmit}
      >
        {({ watch, control }) => (
          <>
            <DropDownSingle
              name="type"
              label={t('type')}
              rules={{ required: t('messages.requiredField') }}
              items={getTypeItems(t)}
              open={typeOpen}
              setOpen={setTypeOpen}
              control={control}
            />
            <FormInputPicker
              name="startDate"
              label={t('startDateTime')}
              rules={{ required: t('messages.requiredField') }}
              mode="datetime"
            />
            <FormInputPicker
              name="endDate"
              label={t('endDateTime')}
              rules={{
                validate: value => {
                  const startDate = watch('startDate');
                  if (!(value instanceof Date) || !(startDate instanceof Date))
                    return t('invalidDate');
                  return IncidentCreateViewDataModel.externalValidateDateRange(
                    startDate,
                    value
                  );
                },
              }}
              mode="datetime"
            />
            <AppInput
              name="source"
              label={t('source')}
              rules={{ required: t('messages.requiredField') }}
            />
            <FormTextArea
              name="comments"
              label={t('comments')}
              numberOfLines={4}
            />
          </>
        )}
      </CreateForm>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: colors.role.background,
  },
});

export default IncidentCreateScreen;
