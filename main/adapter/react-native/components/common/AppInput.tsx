import React from 'react';
import { View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import {
  Controller,
  Control,
  RegisterOptions,
  FieldValues,
} from 'react-hook-form';
import { DefaultTheme, TextInput } from 'react-native-paper';
import { formStyles } from '@/main/adapter/react-native/styles/formStyles';
import colors from '@/main/adapter/react-native/theme/colors';

type Props<T extends FieldValues = FieldValues> = {
  /** Name of the field to register in the form */
  name: string;

  /** Placeholder text displayed inside the input */
  placeholder?: string;

  /** Label text shown above the input */
  label?: string;

  /** Control object from react-hook-form for managing form state */
  control?: Control<T>;

  /** Validation rules for the input field */
  rules?: RegisterOptions<T>;

  /** Mask input text for secure entry (e.g., password) */
  secureTextEntry?: boolean;

  /** Whether the input is editable or read-only */
  editable?: boolean;

  /** External string value for read-only display mode */
  externalValue?: string;

  /** Type of keyboard to display for user input */
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';

  /** Custom style for the container view */
  containerStyle?: StyleProp<ViewStyle>;

  /** Custom text style for the input content */
  contentStyle?: StyleProp<TextStyle>;

  /** Custom outline style for the input border */
  outlineStyle?: StyleProp<ViewStyle>;
};

// Tema de Paper adaptado a los tokens de rol
const paperTheme = {
  ...DefaultTheme,
  roundness: 8,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.role.focus, // color de foco/borde activo
    placeholder: colors.role.textSecondary,
    text: colors.role.textPrimary,
    surface: colors.role.surface,
    background: colors.role.surface,
  },
};

export const AppInput: React.FC<Props> = ({
  name,
  label,
  placeholder,
  editable,
  externalValue,
  control,
  rules,
  secureTextEntry = false,
  keyboardType = 'default',
  containerStyle,
  contentStyle,
  outlineStyle = formStyles.outline,
}) => {
  // Modo solo lectura con externalValue (detalle/ficha)
  if (externalValue !== undefined) {
    return (
      <View style={[formStyles.formItem, containerStyle]}>
        {label && <Text style={[formStyles.label, { color: colors.role.textSecondary }]}>{label}</Text>}
        <TextInput
          theme={paperTheme}
          value={externalValue}
          mode="outlined"
          placeholder={placeholder}
          placeholderTextColor={colors.role.textSecondary}
          contentStyle={[{ color: colors.role.textPrimary }, contentStyle]}
          outlineStyle={outlineStyle}
          textColor={colors.role.textPrimary}
          editable={false}
          style={{ textAlign: 'left' }}
        />
      </View>
    );
  }

  // Modo controlado por react-hook-form
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={[formStyles.formItem, containerStyle]}>
          {label && <Text style={[formStyles.label, { color: colors.role.textSecondary }]}>{label}</Text>}
          <TextInput
            theme={paperTheme}
            value={
              editable === false && value instanceof Date
                ? value.toLocaleString('en-GB', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : typeof value === 'string'
                  ? value
                  : ''
            }
            onChangeText={onChange}
            mode="outlined"
            placeholder={placeholder}
            placeholderTextColor={colors.role.textSecondary}
            contentStyle={
              error
                ? [formStyles.inputWithError, { color: colors.role.textPrimary }, contentStyle]
                : [formStyles.input, { color: colors.role.textPrimary }, contentStyle]
            }
            outlineStyle={outlineStyle}
            error={!!error}
            textColor={colors.role.textPrimary}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize="none"
            editable={editable !== false}
            style={{ textAlign: 'left' }}
          />
          {error && (
            <Text style={[formStyles.errorText, { color: colors.role.danger }]}>
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
};
