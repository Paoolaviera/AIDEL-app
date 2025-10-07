import { RouteProp, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { MainRootStackParamList } from '../../types/mainRootStackParamList';
import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
import { formStyles, loadingScreenStyles } from '../../styles/formStyles';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { useMemo } from 'react';
import { useFetchAssignmentById } from '../../hooks/assignment/useFetchAssignmentById';
import AssignmentForm from '../../components/AssignmentForm';

const AssignmentReadScreen = () => {
  const { t } = useTranslation();
  const route = useRoute<RouteProp<MainRootStackParamList, 'AssignmentRead'>>();
  const { assignmentId, assignmentData } = route.params;
  const uuid = useMemo(
    () => (assignmentId ? new KaiztenUUID(assignmentId) : undefined),
    [assignmentId]
  );

  const { assignment, loading, error } = useFetchAssignmentById(uuid);

  const resolvedAssignment = assignmentData ?? assignment;

  if (loading) {
    return (
      <View style={loadingScreenStyles.center}>
        <ActivityIndicator size="large" />
        <Text>{t('loadingData')}</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={loadingScreenStyles.center}>
        <Text style={loadingScreenStyles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={formStyles.scrollView}>
      <AssignmentForm assignment={resolvedAssignment!} editable={false} />
    </ScrollView>
  );
};

export default AssignmentReadScreen;
