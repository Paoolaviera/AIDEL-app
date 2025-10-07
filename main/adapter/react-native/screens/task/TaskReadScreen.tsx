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
import { useFetchTaskById } from '../../hooks/task/useFetchTaskById';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { AppInput } from '../../components/common/AppInput';
import { useMemo } from 'react';
import { dateTimeToString, formatDateTimeShort } from '@/utils/utils';
import { FormTextArea } from '../../components/common/FormTextArea';

const TaskReadScreen = () => {
  const { t, i18n } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const route = useRoute<RouteProp<MainRootStackParamList, 'TaskRead'>>();
  const { taskId } = route.params;
  const uuid = useMemo(() => new KaiztenUUID(taskId), [taskId]);
  const language: 'es' | 'en' = i18n.language === 'es' ? 'es' : 'en';

  const { task, loading, error, fetchTask } = useFetchTaskById(uuid);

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
          label={t('task', { count: 1 })}
          externalValue={task?.getName().getValue() || ''}
          editable={false}
        />

        <AppInput
          name="startDateTime"
          label={t('startDateTime')}
          externalValue={
            task?.getMinStartTime()
              ? dateTimeToString(task.getMinStartTime(), language)
              : ''
          }
          editable={false}
        />

        <AppInput
          name="endDateTime"
          label={t('endDateTime')}
          externalValue={
            task?.getMaxEndTime()
              ? dateTimeToString(task.getMaxEndTime(), language)
              : ''
          }
          editable={false}
        />

        <AppInput
          name="duration"
          label={t('duration')}
          externalValue={task?.getDuration()?.toString() || ''}
          editable={false}
        />

        <FormTextArea
          name="description"
          label={t('description')}
          externalValue={task?.getDescription()?.getValue() || ''}
          editable={false}
        />
      </View>
    </ScrollView>
  );
};

export default TaskReadScreen;
