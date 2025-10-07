import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Step1AlgorithmScreen from '../screens/planner/Step1AlgorithmScreen';
import Step2DateRangeScreen from '../screens/planner/Step2DateRangeScreen';
import { WizardProvider } from '../context/WizardPlannerContext';
import Step3TaskSelectScreen from '../screens/planner/Step3TaskSelectScreen';
import Step4EmployeeSelectScreen from '../screens/planner/Step4EmployeeSelectScreen';
import Step5SummaryScreen from '../screens/planner/Step5SummaryScreen';

export type PlannerStackParamList = {
  Step1: undefined;
  Step2: undefined;
  Step3: undefined;
  Step4: undefined;
  Step5: undefined;
};

const Stack = createNativeStackNavigator<PlannerStackParamList>();

const ManagerPlannerNavigator = () => {
  return (
    <WizardProvider>
      <Stack.Navigator>
        <Stack.Screen
          name="Step1"
          component={Step1AlgorithmScreen}
          options={{ title: '1. Algoritmo' }}
        />
        <Stack.Screen
          name="Step2"
          component={Step2DateRangeScreen}
          options={{ title: '2. Fechas' }}
        />
        <Stack.Screen
          name="Step3"
          component={Step3TaskSelectScreen}
          options={{ title: '3. Tareas' }}
        />
        <Stack.Screen
          name="Step4"
          component={Step4EmployeeSelectScreen}
          options={{ title: '4. Empleados' }}
        />
        <Stack.Screen
          name="Step5"
          component={Step5SummaryScreen}
          options={{ title: '5. Resumen' }}
        />
      </Stack.Navigator>
    </WizardProvider>
  );
};

export default ManagerPlannerNavigator;
