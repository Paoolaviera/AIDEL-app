// main/adapter/react-native/components/PasswordInput.tsx
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

type Props = TextInputProps & {
  errorMessage?: string;
  isInvalid?: boolean;
};

const PasswordInput: React.FC<Props> = ({
  style,
  isInvalid = false,
  errorMessage,
  ...rest
}) => {
  const [secure, setSecure] = useState(true);

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.inputContainer,
          isInvalid && { borderColor: colors.role.danger },
        ]}
      >
        <TextInput
          {...rest}
          secureTextEntry={secure}
          placeholderTextColor={colors.role.textSecondary}
          style={[styles.input, style]}
        />
        <TouchableOpacity onPress={() => setSecure(s => !s)} style={styles.icon}>
          <Ionicons
            name={secure ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color={colors.role.textSecondary}
          />
        </TouchableOpacity>
      </View>

      {!!isInvalid && !!errorMessage && (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={14} color={colors.role.danger} />
          <View style={{ width: 6 }} />
          <TextInput
            editable={false}
            value={errorMessage}
            style={styles.errorText}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.role.surface,
    borderColor: colors.role.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    color: colors.role.textPrimary,
    paddingVertical: 12,
  },
  icon: {
    marginLeft: 8,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  errorText: {
    flex: 1,
    color: colors.role.danger,
    paddingVertical: 0,
  },
});

export default PasswordInput;
