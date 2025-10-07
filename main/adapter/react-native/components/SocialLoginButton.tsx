import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle } from 'react-native';
import colors from '../theme/colors';

type Props = {
  label: string;
  icon?: React.ReactNode;
  style?: ViewStyle;
  onPress: () => void;
};

const SocialLoginButton: React.FC<Props> = ({ label, icon, style, onPress }) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress} activeOpacity={0.92}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.role.surface, // antes: inputBackground
    borderColor: colors.role.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  icon: {
    marginRight: 8,
  },
  text: {
    color: colors.role.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default SocialLoginButton;
