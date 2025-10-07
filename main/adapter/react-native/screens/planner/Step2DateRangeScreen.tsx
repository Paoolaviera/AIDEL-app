import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PlannerStackParamList } from '../../navigation/ManagerPlannerNavigator';
import { useWizard } from '../../context/WizardPlannerContext';
import { useTranslation } from 'react-i18next';
import { formStyles } from '../../styles/formStyles';
import { DatePickerModal } from 'react-native-paper-dates';
import colors from '../../theme/colors';
import { Button } from '../../components/Button';

type Props = NativeStackScreenProps<PlannerStackParamList, 'Step2'>;

export default function Step2DateRange({ navigation }: Props) {
  const { t, i18n } = useTranslation();

  const { setData } = useWizard();

  // Estados para fechas
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  // Estados de visibilidad de modales
  const [startVisible, setStartVisible] = useState(false);
  const [endVisible, setEndVisible] = useState(false);

  const handleStartConfirm = (params: { date: Date | undefined }) => {
    setStartVisible(false);
    setStartDate(params.date);
  };

  const handleEndConfirm = (params: { date: Date | undefined }) => {
    setEndVisible(false);
    setEndDate(params.date);
  };

  return (
    <View style={styles.container}>
      <Text style={formStyles.title}>{t('selectPeriod')}</Text>

      {/* Botón para seleccionar fecha inicio */}
      <Button
        title={
          startDate
            ? `${t('startDate')}: ${startDate.toLocaleDateString()}`
            : t('selectStartDate')
        }
        onPress={() => setStartVisible(true)}
      />

      {/* Botón para seleccionar fecha fin */}
      <Button
        title={
          endDate
            ? `${t('endDate')}: ${endDate.toLocaleDateString()}`
            : t('selectEndDate')
        }
        onPress={() => setEndVisible(true)}
      />

      {/* Modal para fecha de inicio */}
      <DatePickerModal
        locale="en"
        mode="single"
        visible={startVisible}
        onDismiss={() => setStartVisible(false)}
        date={startDate}
        onConfirm={handleStartConfirm}
      />

      {/* Modal para fecha de fin */}
      <DatePickerModal
        locale="en"
        mode="single"
        visible={endVisible}
        onDismiss={() => setEndVisible(false)}
        date={endDate}
        onConfirm={handleEndConfirm}
      />

      <Button
        title={t('next')}
        onPress={() => {
          setData({ dateRange: { start: startDate!, end: endDate! } });
          navigation.navigate('Step3');
        }}
        disable={!startDate || !endDate}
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
