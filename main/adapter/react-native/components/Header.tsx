import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import colors from '@/main/adapter/react-native/theme/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MainRootStackParamList } from '@/main/adapter/react-native/types/mainRootStackParamList';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type HeaderIcon = {
  icon: React.ReactNode;
  navigateTo: { name: keyof MainRootStackParamList; params?: any };
};

type HeaderProps = {
  icons?: HeaderIcon[];
  showBackButton?: boolean;
};

export const Header = ({ icons = [], showBackButton = true }: HeaderProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();

  const shouldShowBack = showBackButton && navigation.canGoBack();

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      {/* En tema claro, texto oscuro; si usas dark: <StatusBar style="light" /> */}
      <StatusBar style="dark" translucent />
      <View style={styles.container}>
        <View style={styles.left}>
          {shouldShowBack && (
            <TouchableOpacity
              style={styles.iconContainer}
              onPress={() => navigation.goBack()}
            >
              <Ionicons
                name="arrow-back-outline"
                size={24}
                color={colors.role.textPrimary}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.right}>
          {icons.map(({ icon, navigateTo }, index) => (
            <TouchableOpacity
              key={index}
              style={styles.iconContainer}
              onPress={() =>
                navigation.navigate(navigateTo.name, navigateTo.params)
              }
            >
              {icon}
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.role.surface, // antes: colors.background
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginLeft: 16,
  },
  safeArea: {
    backgroundColor: colors.role.surface, // antes: colors.background
  },
});
