import { KaiztenUUID, OperationName } from '@kaizten/kaizten-typescript';
import React, { createContext, useContext, useState } from 'react';

type WizardPlannerData = {
  operationName?: OperationName;
  dateRange: {
    start: Date;
    end: Date;
  };
  tasks: KaiztenUUID[];
  employees: KaiztenUUID[];
};

type WizardPlannerContextType = {
  data: WizardPlannerData;
  setData: (newData: Partial<WizardPlannerData>) => void;
  reset: () => void;
};

const WizardPlannerContext = createContext<
  WizardPlannerContextType | undefined
>(undefined);

export const WizardProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [data, setDataState] = useState<WizardPlannerData>({
    operationName: undefined,
    dateRange: { start: new Date(), end: new Date() },
    tasks: [],
    employees: [],
  });

  const setData = (newData: Partial<WizardPlannerData>) => {
    setDataState(prev => ({ ...prev, ...newData }));
  };

  const reset = () =>
    setDataState({
      operationName: undefined,
      dateRange: { start: new Date(), end: new Date() },
      tasks: [],
      employees: [],
    });

  return (
    <WizardPlannerContext.Provider value={{ data, setData, reset }}>
      {children}
    </WizardPlannerContext.Provider>
  );
};

export const useWizard = () => {
  const ctx = useContext(WizardPlannerContext);
  if (!ctx) throw new Error('useWizard must be used within WizardProvider');
  return ctx;
};
