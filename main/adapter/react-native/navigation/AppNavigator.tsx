// main/adapter/react-native/navigation/AppNavigator.tsx
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { List } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

import { useAuth } from '../context/AuthContext';

import TasksScreen from '../screens/task/TasksScreen';
import TaskReadScreen from '../screens/task/TaskReadScreen';

import EmployeeAssignmentScreen from '../screens/assignment/EmployeeAssignmentScreen';
import AssignmentReadScreen from '../screens/assignment/AssignmentReadScreen';

import EmployeesScreen from '../screens/employee/EmployeesScreen';
import EmployeeReadScreen from '../screens/employee/EmployeeReadScreen';

import EmployeeIncidentScreen from '../screens/incidents/EmployeeIncidentScreen';
import ManagerIncidentScreen from '../screens/incidents/ManagerIncidentScreen';
import IncidentReadScreen from '../screens/incidents/IncidentReadScreen';
import IncidentImpactScreen from '../screens/incidents/IncidentImpactScreen';
import IncidentCreateScreen from '../screens/incidents/IncidentCreateScreen';

import ManagerPlannerNavigator from './ManagerPlannerNavigator';

import SchedulesScreen from '../screens/schedules/SchedulesScreen';
import ShowScheduleScreen from '../screens/schedules/ShowScheduleScreen';

import ManagerHomeScreen from '../screens/home/ManagerHomeScreen';
import EmployeeHomeScreen from '../screens/home/EmployeeHomeScreen';
import UserProfileScreen from '../screens/user/UserProfileScreen';

import colors from '../theme/colors';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

interface CustomHeaderRightProps {
  handleLogout: () => void;
  handleMyUser: () => void;
}

const CustomHeaderRight: React.FC<CustomHeaderRightProps> = ({
  handleLogout,
  handleMyUser,
}) => {
  const { logout } = useAuth();

  const handleLogoutPress = async () => {
    await logout();
    handleLogout();
  };

  return (
    <View style={{ flexDirection: 'row', marginRight: 10 }}>
      <TouchableOpacity onPress={handleMyUser}>
        <Ionicons
          name="person-outline"
          size={24}
          color={colors.role.textInverse}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={handleLogoutPress}>
        <Ionicons
          name="log-out-outline"
          size={24}
          color={colors.role.textInverse}
          style={{ marginLeft: 20 }}
        />
      </TouchableOpacity>
    </View>
  );
};

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const { t } = useTranslation();
  const { isEmployee, isManager } = useAuth();

  const navigation = props.navigation;
  const state = navigation.getState();
  const currentRoute = state.routes[state.index]?.name;

  const isActive = (routeName: string) => routeName === currentRoute;

  const activeTitle = { color: colors.role.primary, fontWeight: 'bold' as const };
  const inactiveTitle = { color: colors.role.textPrimary, fontWeight: 'normal' as const };
  const activeItem = { backgroundColor: colors.role.surfaceMuted };
  const inactiveItem = { backgroundColor: colors.role.surface };
  const leftIconColor = colors.role.textPrimary;

  return (
    <DrawerContentScrollView
      {...props}
      style={{ backgroundColor: colors.role.backgroundAlt }}
    >
      <List.Section>
        {/* Opciones para MANAGER */}
        {isManager() && (
          <>
            <List.Item
              title={t('home')}
              titleStyle={isActive('ManagerHome') ? activeTitle : inactiveTitle}
              style={isActive('ManagerHome') ? activeItem : inactiveItem}
              left={() => (
                <Ionicons name="home-outline" size={24} color={leftIconColor} />
              )}
              onPress={() => navigation.navigate('ManagerHome')}
            />

            <List.Item
              title={t('task', { count: 2 })}
              titleStyle={isActive('TasksList') ? activeTitle : inactiveTitle}
              style={isActive('TasksList') ? activeItem : inactiveItem}
              left={() => (
                <Ionicons
                  name="clipboard-outline"
                  size={24}
                  color={leftIconColor}
                />
              )}
              onPress={() => navigation.navigate('TasksList')}
            />

            <List.Item
              title={t('employee', { count: 2 })}
              titleStyle={isActive('EmployeeList') ? activeTitle : inactiveTitle}
              style={isActive('EmployeeList') ? activeItem : inactiveItem}
              left={() => (
                <Ionicons name="people-outline" size={24} color={leftIconColor} />
              )}
              onPress={() => navigation.navigate('EmployeeList')}
            />

            <List.Item
              title={t('assignment', { count: 2 })}
              titleStyle={
                isActive('EmployeeAssignments') ? activeTitle : inactiveTitle
              }
              style={isActive('EmployeeAssignments') ? activeItem : inactiveItem}
              left={() => (
                <Ionicons
                  name="calendar-outline"
                  size={24}
                  color={leftIconColor}
                />
              )}
              onPress={() => navigation.navigate('EmployeeAssignments')}
            />

            <List.Item
              title={t('incident', { count: 2 })}
              titleStyle={
                isActive('ManagerIncidentsList') ? activeTitle : inactiveTitle
              }
              style={
                isActive('ManagerIncidentsList') ? activeItem : inactiveItem
              }
              left={() => (
                <Ionicons
                  name="alert-circle-outline"
                  size={24}
                  color={leftIconColor}
                />
              )}
              onPress={() => navigation.navigate('ManagerIncidentsList')}
            />

            <List.Item
              title={t('planner', { count: 2 })}
              titleStyle={
                isActive('ManagerPlanner') ? activeTitle : inactiveTitle
              }
              style={isActive('ManagerPlanner') ? activeItem : inactiveItem}
              left={() => <Ionicons name="cog" size={24} color={leftIconColor} />}
              onPress={() => navigation.navigate('ManagerPlanner')}
            />

            <List.Item
              title={t('schedule', { count: 2 })}
              titleStyle={isActive('ScheduleList') ? activeTitle : inactiveTitle}
              style={isActive('ScheduleList') ? activeItem : inactiveItem}
              left={() => (
                <Ionicons
                  name="calendar-outline"
                  size={24}
                  color={leftIconColor}
                />
              )}
              onPress={() => navigation.navigate('ScheduleList')}
            />
          </>
        )}

        {/* Opciones para EMPLOYEE */}
        {isEmployee() && (
          <>
            <List.Item
              title={t('home')}
              titleStyle={isActive('EmployeeHome') ? activeTitle : inactiveTitle}
              style={isActive('EmployeeHome') ? activeItem : inactiveItem}
              left={() => (
                <Ionicons name="home-outline" size={24} color={leftIconColor} />
              )}
              onPress={() => navigation.navigate('EmployeeHome')}
            />

            <List.Item
              title={t('myAssignments')}
              titleStyle={
                isActive('EmployeeAssignments') ? activeTitle : inactiveTitle
              }
              style={isActive('EmployeeAssignments') ? activeItem : inactiveItem}
              left={() => (
                <Ionicons
                  name="calendar-outline"
                  size={24}
                  color={leftIconColor}
                />
              )}
              onPress={() => navigation.navigate('EmployeeAssignments')}
            />

            <List.Item
              title={t('myIncidents')}
              titleStyle={
                isActive('EmployeeIncidentsList') ? activeTitle : inactiveTitle
              }
              style={
                isActive('EmployeeIncidentsList') ? activeItem : inactiveItem
              }
              left={() => (
                <Ionicons
                  name="alert-circle-outline"
                  size={24}
                  color={leftIconColor}
                />
              )}
              onPress={() => navigation.navigate('EmployeeIncidentsList')}
            />
          </>
        )}
      </List.Section>
    </DrawerContentScrollView>
  );
};

const Navigation = () => {
  const { t } = useTranslation();
  const { isEmployee, isManager } = useAuth();

  const initialRouteName = isManager() ? 'ManagerHome' : 'EmployeeHome';

  return (
    <Drawer.Navigator
      initialRouteName={initialRouteName}
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: { width: 350, backgroundColor: colors.role.surface },
      }}
    >
      {isManager() && (
        <>
          <Drawer.Screen
            name="ManagerHome"
            component={ManagerHomeScreen}
            options={{ title: t('home') }}
          />
          <Drawer.Screen
            name="TasksList"
            component={TasksScreen}
            options={{ title: t('task', { count: 2 }) }}
          />
          <Drawer.Screen
            name="EmployeeList"
            component={EmployeesScreen}
            options={{ title: t('employee', { count: 2 }) }}
          />
          <Drawer.Screen
            name="EmployeeAssignments"
            component={EmployeeAssignmentScreen}
            options={{ title: t('assignment', { count: 2 }) }}
          />
          <Drawer.Screen
            name="ManagerIncidentsList"
            component={ManagerIncidentScreen}
            options={{ title: t('incident', { count: 2 }) }}
          />
          <Drawer.Screen
            name="ManagerPlanner"
            component={ManagerPlannerNavigator}
            options={{ title: t('planner', { count: 2 }) }}
          />
          <Drawer.Screen
            name="ScheduleList"
            component={SchedulesScreen}
            options={{ title: t('schedule', { count: 2 }) }}
          />
        </>
      )}

      {isEmployee() && (
        <>
          <Drawer.Screen
            name="EmployeeHome"
            component={EmployeeHomeScreen}
            options={{ title: t('home') }}
          />
          <Drawer.Screen
            name="EmployeeAssignments"
            component={EmployeeAssignmentScreen}
            options={{ title: t('myAssignments') }}
          />
          <Drawer.Screen
            name="EmployeeIncidentsList"
            component={EmployeeIncidentScreen}
            options={{ title: t('myIncidents') }}
          />
        </>
      )}
    </Drawer.Navigator>
  );
};

const AppLayout = () => {
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      initialRouteName="AIdel"
      screenOptions={{
        headerStyle: {
          height: 60,
          backgroundColor: colors.role.primary,
        },
        headerTitleStyle: {
          color: colors.role.textInverse,
          fontSize: 20,
          fontWeight: 'bold',
        },
        headerTitleAlign: 'center',
        headerTintColor: colors.role.textInverse,
      }}
    >
      <Stack.Screen
        name="AIdel"
        component={Navigation}
        options={({ navigation }) => ({
          headerStyle: {
            height: 80,
            backgroundColor: colors.role.primary,
          },
          headerTitleStyle: { fontSize: 20, color: colors.role.textInverse },
          headerTitleAlign: 'center',
          headerRight: () => (
            <CustomHeaderRight
              handleLogout={() => navigation.navigate('Login')}
              handleMyUser={() => navigation.navigate('UserProfile')}
            />
          ),
        })}
      />
      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
        options={{ title: t('profile') }}
      />
      <Stack.Screen
        name="TaskRead"
        component={TaskReadScreen}
        options={{ title: t('task', { count: 1 }) }}
      />
      <Stack.Screen
        name="EmployeeRead"
        component={EmployeeReadScreen}
        options={{ title: t('employee', { count: 1 }) }}
      />
      <Stack.Screen
        name="AssignmentRead"
        component={AssignmentReadScreen}
        options={{ title: t('assignment', { count: 1 }) }}
      />
      <Stack.Screen
        name="IncidentRead"
        component={IncidentReadScreen}
        options={{ title: t('incident', { count: 1 }) }}
      />
      <Stack.Screen
        name="IncidentImpact"
        component={IncidentImpactScreen}
        options={{ title: t('incidentImpact') }}
      />
      <Stack.Screen
        name="IncidentCreate"
        component={IncidentCreateScreen}
        options={{ title: t('addIncident') }}
      />
      <Stack.Screen
        name="ShowSchedule"
        component={ShowScheduleScreen}
        options={{ title: t('scheduleDetails') }}
      />
    </Stack.Navigator>
  );
};

const AppNavigator = () => <AppLayout />;

export default AppNavigator;
