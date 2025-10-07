import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { formStyles } from '../../styles/formStyles';
import colors from '../../theme/colors';

interface Props {
  value: string;
  onPress: () => void;
  label?: string;
  buttonLabel?: string;
}

export const InputWithButton: React.FC<Props> = ({
  value,
  onPress,
  label,
  buttonLabel = 'Ver',
}) => {
  return (
    <View style={styles.wrapper}>
      {label && <Text style={formStyles.label}>{label}</Text>}

      <View style={styles.container}>
        <TextInput style={styles.input} value={value} editable={false} />
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.role.surface,
    borderColor: colors.role.border,
    borderWidth: 1,
    borderRadius: 28,
    alignItems: 'center',
    paddingLeft: 8,
    height: 56,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.role.textPrimary,
    paddingVertical: 0,
    paddingHorizontal: 12,
  },
  button: {
    backgroundColor: colors.role.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 28,
    justifyContent: 'center',
    height: '100%',
    width: 110,
    flexShrink: 1,
  },
  buttonText: {
    color: colors.role.textPrimary,
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
  },
});
