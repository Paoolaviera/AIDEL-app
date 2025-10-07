import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import MainLayout from '../../layouts/MainLayout';
import {
  ScrollView,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import { KaiztenUUID, toCamelCase } from '@kaizten/kaizten-typescript';
import { AppInput } from '../../components/common/AppInput';
import { useMemo } from 'react';
import { dateTimeToString, formatDateTimeShort } from '@/utils/utils';
import { FormTextArea } from '../../components/common/FormTextArea';
import { useFetchIncidentById } from '../../hooks/incident/useFetchIncidentById';
import { Button } from '../../components/Button';

const IncidentReadScreen = () => {
  const { t, i18n } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const route = useRoute<RouteProp<MainRootStackParamList, 'IncidentRead'>>();
  const { incidentId } = route.params;
  const uuid = useMemo(() => new KaiztenUUID(incidentId), [incidentId]);
  const language: 'es' | 'en' = i18n.language === 'es' ? 'es' : 'en';

  const { incident, loading, error, fetchIncident } =
    useFetchIncidentById(uuid);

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
          name="type"
          label={t('type')}
          externalValue={t(toCamelCase(incident?.getType().getValue() || ''))}
          editable={false}
        />

        {incident?.getEmployee() && (
          <AppInput
            name="employee"
            label={t('employee', { count: 1 })}
            externalValue={
              incident?.getEmployee()
                ? `${incident.getEmployee()?.getName().getValue()} ${incident.getEmployee()?.getSurname1().getValue()}`
                : ''
            }
            editable={false}
          />
        )}

        <AppInput
          name="startDateTime"
          label={t('startDateTime')}
          externalValue={
            incident?.getStartDate()
              ? dateTimeToString(incident.getStartDate()!, language)
              : ''
          }
          editable={false}
        />

        <AppInput
          name="endDateTime"
          label={t('endDateTime')}
          externalValue={
            incident?.getEndDate()
              ? dateTimeToString(incident.getEndDate()!, language)
              : ''
          }
          editable={false}
        />

        <AppInput
          name="status"
          label={t('status')}
          externalValue={t(toCamelCase(incident?.getStatus().getValue() || ''))}
          editable={false}
        />

        <FormTextArea
          name="comments"
          label={t('comments')}
          externalValue={incident?.getComments()?.getValue() || ''}
          editable={false}
        />

        <AppInput
          name="createdAt"
          label={t('createdAt')}
          externalValue={
            incident?.getCreatedAt()
              ? dateTimeToString(incident.getCreatedAt(), language)
              : ''
          }
          editable={false}
        />

        <Button
          title={t('showImpact')}
          onPress={() =>
            navigation.navigate('IncidentImpact', { incidentId: incidentId })
          }
        />
      </View>
    </ScrollView>
  );
};

export default IncidentReadScreen;
