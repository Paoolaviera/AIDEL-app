import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  Controller,
  Control,
  RegisterOptions,
  FieldValues,
} from 'react-hook-form';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';
import { TextInput, DefaultTheme } from 'react-native-paper';
import colors from '../../theme/colors';
import { formStyles } from '../../styles/formStyles';

type Props<T extends FieldValues = FieldValues> = {
  name: string;
  label?: string;
  placeholder?: string;
  control?: Control<T>;
  rules?: RegisterOptions<T>;
  mode?: 'date' | 'time' | 'datetime';
};

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.role.accent,
    placeholder: colors.role.textSecondary
  },
  roundness: 8,
};

export const FormInputPicker: React.FC<Props> = ({
  name,
  label,
  placeholder,
  control,
  rules,
  mode = 'date',
}) => {
  const [dateVisible, setDateVisible] = useState(false);
  const [timeVisible, setTimeVisible] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const currentDate = value instanceof Date ? value : undefined;

        const handleDateConfirm = (params: { date: Date | undefined }) => {
          setDateVisible(false);
          if (params.date) {
            if (mode === 'datetime') {
              const base = new Date(params.date);
              if (currentDate) {
                base.setHours(currentDate.getHours(), currentDate.getMinutes());
              }
              onChange(base);
              // abrir directamente el time picker
              setTimeVisible(true);
            } else {
              onChange(params.date);
            }
          }
        };

        const handleTimeConfirm = ({
          hours,
          minutes,
        }: {
          hours: number;
          minutes: number;
        }) => {
          setTimeVisible(false);
          const base = currentDate ? new Date(currentDate) : new Date();
          base.setHours(hours, minutes, 0, 0);
          onChange(base);
        };

        const displayValue =
          currentDate && mode === 'date'
            ? currentDate.toLocaleDateString('en-GB')
            : currentDate && mode === 'time'
              ? currentDate.toLocaleTimeString('en-GB', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })
              : currentDate && mode === 'datetime'
                ? currentDate.toLocaleString('en-GB', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '';

        return (
          <View style={formStyles.formItem}>
            {label && <Text style={formStyles.label}>{label}</Text>}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                if (mode === 'time') setTimeVisible(true);
                else setDateVisible(true);
              }}
            >
              <TextInput
                theme={theme}
                value={displayValue}
                editable={false}
                mode="outlined"
                placeholder={placeholder}
                placeholderTextColor={formStyles.placeholder.color}
                contentStyle={
                  error ? formStyles.inputWithError : formStyles.input
                }
                outlineStyle={formStyles.outline}
                textColor={formStyles.input.color}
                error={!!error}
                pointerEvents="none" // <---- importante, evita conflicto con TouchableOpacity
              />
            </TouchableOpacity>

            {error && <Text style={formStyles.errorText}>{error.message}</Text>}

            {/* Modal de fecha */}
            <DatePickerModal
              locale="en"
              mode="single"
              visible={dateVisible}
              onDismiss={() => setDateVisible(false)}
              date={currentDate}
              onConfirm={handleDateConfirm}
            />

            {/* Modal de hora */}
            <TimePickerModal
              visible={timeVisible}
              onDismiss={() => setTimeVisible(false)}
              onConfirm={handleTimeConfirm}
              hours={currentDate?.getHours()}
              minutes={currentDate?.getMinutes()}
            />
          </View>
        );
      }}
    />
  );
};
