import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import {
  KanaliProblemJsonFileSupplier,
  KanaliSolution,
  KanaliSolutionJsonFileSupplier,
  type KanaliProblem,
} from '@kaizten/kanali_core-typescript';
import { useMemo, useState, useEffect, useCallback } from 'react';
import { useFetchTaskKaiztenTaskById } from '../../hooks/task-kaizten-task/useFetchTaskById';
import { useAuth } from '../../context/AuthContext';
import {
  Assignment,
  KanaliSolutionToAssignmentService,
} from '@kaizten/aidel_core-typescript';
import { useFetchTaskByName } from '../../hooks/task/useFetchTaskByName';
import { useCreateEmployee } from '../../hooks/employee/useCreateEmployee';
import { useFetchEmployeeByName } from '../../hooks/employee/useFetchEmployeeByName';
import { useFetchQualificationByName } from '../../hooks/qualification/useFetchEmployeeByName';
import AssignmentDashboard from '../../components/AssignmentsDashboard';
import { Button } from '../../components/Button';
import { useCreateAssignments } from '../../hooks/assignment/useCreateAssignments';
import Toast from 'react-native-toast-message';
import { TextLink } from '../../components/TextLink';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const ShowScheduleScreen = () => {
  const { t } = useTranslation();
  const { organization } = useAuth();
  const route = useRoute<RouteProp<MainRootStackParamList, 'ShowSchedule'>>();
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamList>>();
  const { taskId } = route.params;
  const uuid = useMemo(() => new KaiztenUUID(taskId), [taskId]);

  const [instance, setInstance] = useState<object | null>(null);
  const [solution, setSolution] = useState<object | null>(null);
  const [kanaliInstance, setKanaliInstance] = useState<KanaliProblem | null>(
    null
  );
  const [kanaliSolution, setKanaliSolution] = useState<KanaliSolution | null>(
    null
  );
  const [assignments, setAssignments] = useState<Assignment[] | null>(null);

  const kanaliProfile = 'Kanali';

  const { task, loading, error } = useFetchTaskKaiztenTaskById(uuid);
  const { fetchTaskByName } = useFetchTaskByName();
  const { createEmployee } = useCreateEmployee();
  const { fetchEmployeeByName } = useFetchEmployeeByName();
  const { fetchQualificationByName } = useFetchQualificationByName();
  const {
    createAssignments,
    loading: creatingAssignments,
    error: creatingAssignmentsError,
  } = useCreateAssignments();

  const showToast = useCallback(
    (message: string, type: 'success' | 'error') => {
      Toast.show({
        type,
        text1: message,
      });
    },
    [t]
  );

  const readData = async (url: string) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Network error: ${response.statusText}`);
      }
      return await response.json();
    } catch (err: any) {
      console.error(`Read error for ${url}:`, err);
      showToast(err.message, 'error');
      return null;
    }
  };

  useEffect(() => {
    const readInstanceAndSolution = async () => {
      if (!task) return;
      const inputUrl = task.getInputData()?.[0]?.href;
      const outputUrl = task.getOutputDataUrl()?.href;

      if (inputUrl) setInstance(await readData(inputUrl));
      if (outputUrl) setSolution(await readData(outputUrl));
    };
    readInstanceAndSolution();
  }, [task]);

  useEffect(() => {
    if (instance && organization === kanaliProfile) {
      const supplier = new KanaliProblemJsonFileSupplier();
      setKanaliInstance(supplier.getFromJson(instance));
    }
  }, [instance, organization]);

  useEffect(() => {
    if (solution && kanaliInstance && organization === kanaliProfile) {
      const supplier = new KanaliSolutionJsonFileSupplier();
      setKanaliSolution(supplier.getFromJson(kanaliInstance.clone(), solution));
    }
  }, [solution, organization, kanaliInstance]);

  useEffect(() => {
    const fetchAssignments = async () => {
      if (!kanaliInstance || !kanaliSolution || organization !== kanaliProfile)
        return;
      const service = new KanaliSolutionToAssignmentService();
      const newAssignments = await service.solutionToAssignments(
        kanaliInstance,
        kanaliSolution,
        fetchEmployeeByName,
        fetchTaskByName,
        createEmployee,
        fetchQualificationByName
      );
      setAssignments(newAssignments);
    };
    fetchAssignments();
  }, [kanaliInstance, kanaliSolution, organization]);

  const handleSubmit = async () => {
    if (!assignments) {
      showToast(t('messages.noAssignmentsToCreate'), 'error');
      return;
    }
    try {
      await createAssignments(assignments);
      showToast(t('messages.assignmentsCreatedSuccessfully'), 'success');
    } catch (err: any) {
      console.error('Error creating assignments:', err);
      showToast(err.message || t('messages.assignmentCreationFailed'), 'error');
    }
  };

  // Mostrar errores de hooks
  useEffect(() => {
    if (error) showToast(error, 'error');
    if (creatingAssignmentsError) showToast(creatingAssignmentsError, 'error');
  }, [error, creatingAssignmentsError, showToast]);

  const isLoading = loading || creatingAssignments;

  if (isLoading) {
    return (
      <View style={loadingScreenStyles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('loadingData')}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={formStyles.scrollView}>
      <View style={formStyles.container}>
        <Text style={formStyles.title}>{t('details')}</Text>
        {assignments && (
          <>
            <AssignmentDashboard
              assignments={assignments}
              renderActions={(assignment: Assignment) => (
                <TextLink
                  key={assignment.getId().getValue()}
                  text={t('view')}
                  onPress={() =>
                    navigation.navigate('AssignmentRead', {
                      assignmentData: assignment,
                    })
                  }
                />
              )}
            />
            <Button
              title={
                creatingAssignments
                  ? t('creatingAssignments')
                  : t('assignmentSchedule')
              }
              onPress={handleSubmit}
              disable={creatingAssignments}
            />
          </>
        )}
      </View>
      <Toast />
    </ScrollView>
  );
};

export default ShowScheduleScreen;
