import React from 'react';
import { View, Text } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
  useForm,
} from 'react-hook-form';
import { formStyles } from '@/main/adapter/react-native/styles/formStyles';

type Props<
  T extends string | number = string,
  FormValues extends FieldValues = FieldValues,
> = {
  name: Path<FormValues>;
  items: { label: string; value: T }[];
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  control?: Control<FormValues>;
  label?: string;
  rules?: RegisterOptions<FormValues>;
  preSelectionMessage?: string;
  disabled?: boolean;
  value?: T;
  onChange?: (value: T | ((prev: T) => T)) => void;
};

export const DropDownSingle = <
  T extends string | number = string,
  FormValues extends FieldValues = FieldValues,
>({
  name,
  label,
  rules,
  items,
  control,
  open,
  setOpen,
  preSelectionMessage = '',
  disabled,
  value,
  onChange,
}: Props<T, FormValues>) => {
  const SEARCH_PLACEHOLDER = 'Escribe algo...';
  if (control && name) {
    return (
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { value, onChange }, fieldState: { error } }) => (
          <View style={formStyles.formItem}>
            {label && <Text style={formStyles.label}>{label}</Text>}
            <DropDownPicker
              open={open}
              value={value}
              items={items}
              setOpen={setOpen}
              setValue={callback => {
                const newVal =
                  typeof callback === 'function'
                    ? callback(value as T)
                    : callback;
                onChange(newVal === value ? null : newVal);
              }}
              placeholder={preSelectionMessage}
              placeholderStyle={formStyles.preSelectionMessage}
              multiple={false}
              mode="SIMPLE"
              style={[
                formStyles.dropdownContainer,
                error && { borderColor: 'red' },
              ]}
              textStyle={formStyles.dropdownText}
              listMode="MODAL"
              listParentContainerStyle={formStyles.listParentContainerStyle}
              modalContentContainerStyle={formStyles.modalContentContainerStyle}
              disabled={disabled}
              closeAfterSelecting={false}
              searchable={true}
              searchPlaceholder={SEARCH_PLACEHOLDER}
              searchTextInputStyle={{ color: 'white' }}
            />
            {error && <Text style={formStyles.errorText}>{error.message}</Text>}
          </View>
        )}
      />
    );
  }
  return (
    <View style={formStyles.formItem}>
      {label && <Text style={formStyles.label}>{label}</Text>}
      <DropDownPicker
        open={open}
        value={value!}
        items={items}
        setOpen={setOpen}
        setValue={onChange!}
        placeholder={preSelectionMessage}
        placeholderStyle={formStyles.preSelectionMessage}
        multiple={false}
        mode="SIMPLE"
        style={formStyles.dropdownContainer}
        textStyle={formStyles.dropdownText}
        listMode="MODAL"
        listParentContainerStyle={formStyles.listParentContainerStyle}
        modalContentContainerStyle={formStyles.modalContentContainerStyle}
        disabled={disabled}
        searchable={true}
        searchPlaceholder={SEARCH_PLACEHOLDER}
        searchTextInputStyle={{ color: 'white' }}
      />
    </View>
  );
};
