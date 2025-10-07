import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import colors from '../theme/colors';
import { MainRootStackParamList } from '../types/mainRootStackParamList';

export type FooterIcon = {
  key: string;
  icon: React.ReactElement;
  navigateTo: {
    name: keyof MainRootStackParamList;
    params?: MainRootStackParamList[keyof MainRootStackParamList];
  };
};

type FooterProps = { icons: FooterIcon[] };

const Footer: React.FC<FooterProps> = ({ icons }) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  return (
    <View style={styles.container}>
      {icons.map(({ key, icon, navigateTo }) => (
        <TouchableOpacity
          key={key}
          style={styles.button}
          onPress={() =>
            navigation.navigate(
              navigateTo.name as any,
              (navigateTo.params as any) ?? undefined
            )
          }
          activeOpacity={0.8}
        >
          {icon}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    // Antes: colors.surface ❌
    // Usa algo existente en tu tema:
    backgroundColor: (colors as any).darkBackgroundColor ?? colors.role.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    // Antes: colors.border ❌
    borderTopColor: (colors as any).inputBackground ?? '#333',
  },
  button: {
    padding: 8,
    borderRadius: 12,
  },
});

export default Footer;
