import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import colors from '@/main/adapter/react-native/theme/colors';
import typography from '@/main/adapter/react-native/theme/typography';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

type Props = {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disable?: boolean;
  variant?: Variant;
};

export const Button: React.FC<Props> = ({
  title,
  onPress,
  style,
  textStyle,
  disable = false,
  variant = 'primary',
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: colors.role.secondary,
          textColor: colors.role.textInverse,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          textColor: colors.role.primary,
          borderColor: colors.role.border,
          borderWidth: 1,
        };
      case 'danger':
        return {
          backgroundColor: colors.role.danger,
          textColor: colors.role.textInverse,
        };
      case 'primary':
      default:
        return {
          backgroundColor: colors.role.primary,
          textColor: colors.role.textInverse,
        };
    }
  };

  const { backgroundColor, textColor, borderColor, borderWidth } =
    getVariantStyles();

  return (
    <TouchableOpacity
      style={[
        styles.base,
        { backgroundColor, borderColor, borderWidth },
        disable && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disable}
      activeOpacity={0.9}
    >
      <Text
        style={[
          styles.text,
          { color: textColor },
          disable && styles.textDisabled,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  text: {
    ...typography.body,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
  textDisabled: {
    color: colors.role.textSecondary,
  },
});

export default Button;
