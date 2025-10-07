import React, { useMemo } from 'react';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import colors from '@/main/adapter/react-native/theme/colors';
import type { DateData } from 'react-native-calendars';
import { Assignment } from '@kaizten/aidel_core-typescript';

LocaleConfig.locales['es'] = {
  monthNames: [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ],
  monthNamesShort: [
    'Ene',
    'Feb',
    'Mar',
    'Abr',
    'May',
    'Jun',
    'Jul',
    'Ago',
    'Sep',
    'Oct',
    'Nov',
    'Dic',
  ],
  dayNames: [
    'Domingo',
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
  ],
  dayNamesShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  today: 'Hoy',
};

LocaleConfig.defaultLocale = 'es';

type Props = {
  shifts: Assignment[];
  selectedDate: string | null;
  onDaySelect: (data: string) => void;
};

export const ShiftCalendar: React.FC<Props> = ({
  shifts,
  selectedDate,
  onDaySelect,
}) => {
  const markedDates = useMemo(() => {
    const marks: Record<string, object> = {};

    console.log('Shifts received in ShiftCalendar:', shifts);
    console.log('Selected date in ShiftCalendar:', selectedDate);

    shifts.forEach(shift => {
      const dateValue = shift.getStartTime().toISOString().split('T')[0];
      if (!marks[dateValue]) {
        marks[dateValue] = { marked: true, dotColor: colors.role.accent };
      }
    });

    if (!marks[selectedDate!]) {
      marks[selectedDate!] = { selected: true };
    }

    return marks;
  }, [shifts, selectedDate]);

  return (
    <Calendar
      onDayPress={(day: DateData) => {
        onDaySelect(day.dateString);
      }}
      markedDates={markedDates}
      theme={{
        calendarBackground: colors.role.background,
        textSectionTitleColor: colors.role.textPrimary,
        dayTextColor: colors.role.textPrimary,
        monthTextColor: colors.role.textPrimary,
      }}
    />
  );
};
