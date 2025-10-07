import React, { useEffect, useMemo } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';
import { useWizard } from '../../context/WizardPlannerContext';
import { Button } from '../../components/Button';
import { useGenerateInstance } from '../../hooks/instances/useGenerateInstance';
import { useUploadInstance } from '../../hooks/instances/useUploadInstance';
import { useRunOperation } from '../../hooks/instances/useRunOperation';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { ScenarioName, TaskName } from '@kaizten/kaizten-typescript';

export default function Step5Summary() {
  const { t } = useTranslation();
  const { data, reset } = useWizard();
  const { organization } = useAuth();

  const { generateInstance, instance, loading, error } = useGenerateInstance();
  const {
    uploadInstance,
    loading: uploadLoading,
    error: uploadError,
  } = useUploadInstance();
  const {
    runOperation,
    loading: runLoading,
    error: runError,
    task,
  } = useRunOperation();

  // Estado combinado de carga
  const isBusy = useMemo(
    () => loading || uploadLoading || runLoading,
    [loading, uploadLoading, runLoading]
  );

  // Generar instancia al entrar
  useEffect(() => {
    generateInstance(
      new ScenarioName(organization!),
      data.dateRange.start,
      data.dateRange.end,
      data.tasks,
      data.employees
    ).catch(err => {
      Toast.show({
        type: 'error',
        text1: t('errorGeneratingInstance'),
        text2: err.message,
      });
    });
  }, [data, generateInstance, organization, t]);

  // Mostrar errores si ocurren en cualquier fase
  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: t('errorGeneratingInstance'),
        text2: error,
      });
    }
  }, [error, t]);

  useEffect(() => {
    if (uploadError) {
      Toast.show({
        type: 'error',
        text1: t('errorUploadingInstance'),
        text2: uploadError,
      });
    }
  }, [uploadError, t]);

  useEffect(() => {
    if (runError) {
      Toast.show({
        type: 'error',
        text1: t('errorRunningOperation'),
        text2: runError,
      });
    }
  }, [runError, t]);

  const handleSubmit = async () => {
    if (!instance) {
      Toast.show({ type: 'error', text1: t('noInstanceToSubmit') });
      return;
    }

    try {
      const instanceName = `${Date.now()}`;
      const minioPath = await uploadInstance(instanceName, instance);

      if (minioPath && data.operationName) {
        Toast.show({
          type: 'success',
          text1: t('instanceUploaded'),
          text2: minioPath.getValue(),
        });
        await runOperation(new TaskName(instanceName), data.operationName, [
          minioPath,
        ]);
        if (task) {
          Toast.show({
            type: 'success',
            text1: t('taskStarted'),
            text2: task.getName().getValue(),
          });
          reset();
        }
      }
    } catch (err: any) {
      Toast.show({
        type: 'error',
        text1: t('unexpectedError'),
        text2: err.message,
      });
    }
  };

  if (isBusy) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('processing')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('summary')}</Text>
      <Text>
        📂 {t('scenario')}: {organization}
      </Text>
      <Text>
        📅 {t('dateRange')}: {data.dateRange.start.toDateString()} →{' '}
        {data.dateRange.end.toDateString()}
      </Text>
      <Text>
        📝 {t('tasks')}: {data.tasks.length}
      </Text>
      <Text>
        👥 {t('employees')}: {data.employees.length}
      </Text>
      <Text>
        ⚙️ {t('operation')}:{' '}
        {data.operationName ? data.operationName.getValue() : t('none')}
      </Text>
      <Button title={t('finishAndSubmit')} onPress={handleSubmit} />
      <Toast /> {/* Render del toast */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    marginVertical: 6,
  },
});
