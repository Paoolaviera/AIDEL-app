import { Assignment } from '@kaizten/aidel_core-typescript';

export type MainRootStackParamList = {
  ManagerHome: undefined;
  EmployeeHome: undefined;
  UserProfile: undefined;

  TasksList: undefined;
  TaskRead: { taskId: string };

  EmployeeList: undefined;

  EmployeeAssignmentsList: undefined;
  AssignmentRead: {
    assignmentId?: string;
    assignmentData?: Assignment;
  };
  EmployeeRead: { employeeId: string };

  EmployeeIncidentsList: undefined;
  IncidentRead: { incidentId: string };
  IncidentImpact: { incidentId: string };

  ManagerIncidentsList: undefined;
  IncidentCreate: undefined;

  ScheduleList: undefined;
  ShowInstance: { taskId: string };
  ShowSchedule: { taskId: string };

  Profile: undefined;
  Calendar: undefined;
};
