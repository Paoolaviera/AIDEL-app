import React from 'react';
import { SafeAreaView, View, StyleSheet } from 'react-native';

import colors from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import Footer, { FooterIcon } from '../components/Footer';

type Props = { children: React.ReactNode };

const MainLayout: React.FC<Props> = ({ children }) => {
  const { isManager, isEmployee } = useAuth();
  const role: 'MANAGER' | 'EMPLOYEE' | 'GUEST' =
    isManager() ? 'MANAGER' : isEmployee() ? 'EMPLOYEE' : 'GUEST';

  const footerIcons: FooterIcon[] = [
    // { key: 'tasks', icon: <TasksIcon/>, navigateTo: { name: 'Tasks' } },
    // puedes añadir condicionales si quieres: ...(role === 'MANAGER' ? [...] : [])
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>{children}</View>
      {footerIcons.length > 0 ? <Footer icons={footerIcons} /> : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.role.background },
  container: { flex: 1, backgroundColor: colors.role.background },
});

export default MainLayout;
