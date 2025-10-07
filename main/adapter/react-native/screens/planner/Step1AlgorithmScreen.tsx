import React, { useMemo } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PlannerStackParamList } from '../../navigation/ManagerPlannerNavigator';
import { useWizard } from '../../context/WizardPlannerContext';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import {
  Operation,
  OperationName,
  pascalCaseToCamelCase,
  ScenarioName,
} from '@kaizten/kaizten-typescript';
import { useFetchAllOperationByScenario } from '../../hooks/operation/useFetchAllOperationByScenario';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import { RadioButton } from 'react-native-paper';
import colors from '../../theme/colors';
import { Button } from '../../components/Button';

type Props = NativeStackScreenProps<PlannerStackParamList, 'Step1'>;

export default function Step1Algorithm({ navigation }: Props) {
  const { t } = useTranslation();
  const { setData, data } = useWizard();
  const { organization } = useAuth();

  const scenarioName: ScenarioName = useMemo(
    () => new ScenarioName(organization!),
    [organization]
  );

  const { operations, loading, error } =
    useFetchAllOperationByScenario(scenarioName);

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
    <View style={styles.container}>
      <Text style={formStyles.title}>{t('selectOperation')}</Text>
      <RadioButton.Group
        onValueChange={value =>
          setData({ operationName: new OperationName(value) })
        }
        value={data.operationName?.getValue() ?? ''}
      >
        {operations.map((op: Operation) => (
          <View key={op.getId().getValue()} style={styles.radioItem}>
            <RadioButton value={op.getName().getValue()} />
            <Text>{t(pascalCaseToCamelCase(op.getName().getValue()))}</Text>
          </View>
        ))}
      </RadioButton.Group>

      <Button
        title={t('next')}
        onPress={() => {
          navigation.navigate('Step2');
        }}
        disable={!data.operationName}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.role.background,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
});
