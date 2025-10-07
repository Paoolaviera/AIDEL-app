import React from 'react';
import { View, Text } from 'react-native';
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
  name: string;
  placeholder?: string;
  label?: string;
  control?: Control<T>;
  rules?: RegisterOptions<T>;
  editable?: boolean;
  externalValue?: string;
  numberOfLines?: number;
};

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.role.accent,
    placeholder: colors.role.textSecondary,
  },
  roundness: 8,
};

export const FormTextArea: React.FC<Props> = ({
  name,
  label,
  placeholder,
  editable,
  externalValue,
  control,
  rules,
  numberOfLines = 4,
}) => {
  if (externalValue !== undefined) {
    return (
      <View style={formStyles.formItem}>
        {label && <Text style={formStyles.label}>{label}</Text>}
        <TextInput
          theme={theme}
          value={externalValue}
          mode="outlined"
          placeholder={placeholder}
          placeholderTextColor={formStyles.placeholder.color}
          contentStyle={[
            formStyles.input,
            { minHeight: numberOfLines * 24 },
            { borderRadius: 12 },
          ]}
          outlineStyle={formStyles.outline}
          textColor={formStyles.input.color}
          editable={editable !== false}
          multiline
          numberOfLines={numberOfLines}
        />
      </View>
    );
  }

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={formStyles.formItem}>
          {label && <Text style={formStyles.labelAreaText}>{label}</Text>}
          <TextInput
            theme={theme}
            value={
              externalValue !== undefined
                ? externalValue
                : typeof value === 'string'
                  ? value
                  : ''
            }
            onChangeText={onChange}
            mode="outlined"
            placeholder={placeholder}
            placeholderTextColor={formStyles.placeholder.color}
            contentStyle={[
              formStyles.input,
              { minHeight: numberOfLines * 24 },
              { borderRadius: 12 },
            ]}
            outlineStyle={formStyles.outline}
            error={!!error}
            textColor={formStyles.input.color}
            editable={editable !== false}
            multiline
            numberOfLines={numberOfLines}
            autoCapitalize="sentences"
          />
          {error && <Text style={formStyles.errorText}>{error.message}</Text>}
        </View>
      )}
    />
  );
};
