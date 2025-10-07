import { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useAuth } from "../../context/AuthContext";
import { Assignment } from "@kaizten/aidel_core-typescript";
import { format } from 'date-fns';
import { useFetchAssignmentByEmployee } from "../../hooks/assignment/useFetchAssignmentByEmployee";
import { KaiztenJWTPreferredUsername } from "@kaizten/kaizten-typescript";
import { useFetchEmployeeByUsername } from "../../hooks/employee/useFetchEmployeeByUsername";
import { Button } from "../../components/Button";

const EmployeeHomeScreen = () => {
  const { username } = useAuth();
  const [currentTime, setCurrentTime] = useState(format(new Date(), 'HH:mm:ss'));
  const [hasClockedInToday, setHasClockedInToday] = useState(false);
  const user: KaiztenJWTPreferredUsername = useMemo(
    () => new KaiztenJWTPreferredUsername(username!),
    [username]
  );

  const { employee, loading, error } = useFetchEmployeeByUsername(user);
	
  const employeeId = employee ? employee.getId() : undefined;

   const assignmentFilter = (startDateTime?: Date, endDateTime?: Date) => {
    const formattedStartDate = startDateTime
      ? startDateTime.toISOString().split('T')[0]
      : '';
    if (!endDateTime) {
      return `and=startTime%7Cgt%7C${formattedStartDate}`;
    }

    const formattedEndDate = new Date(endDateTime);
    formattedEndDate.setDate(formattedEndDate.getDate() + 1);
    const formattedEndDateStr = formattedEndDate.toISOString().split('T')[0];

    return `and=startTime%7Cgt%7C${formattedStartDate}%26endTime%7Clt%7C${formattedEndDateStr}`;
  };

  
  const assignmentFilterPerDay = assignmentFilter(new Date(), new Date());

  const {
    assignments,
    loading: assignmentsLoading,
    error: assignmentsError,
  } = useFetchAssignmentByEmployee(employeeId, assignmentFilterPerDay);
	
	  // Función para fichar
  const handleClockIn = () => {
    // Aquí iría la llamada al backend para registrar el fichaje
    setHasClockedInToday(true);
    // opcional: mostrar Toast o Alert de éxito
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(format(new Date(), 'HH:mm:ss'));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

    const renderAssignment = ({ item }: { item: Assignment }) => (
    <View style={styles.assignmentCard}>
      <Text style={styles.assignmentTitle}>{item.getTask().getName().getValue()}</Text>
      <Text style={styles.assignmentTime}>
        {format(new Date(item.getStartTime()), 'HH:mm')}
        </Text>
        <Text> - </Text>
        <Text style={styles.assignmentTime}>
        {format(new Date(item.getEndTime()), 'HH:mm')}
        </Text>
      {/* Opcional: botón de marcar como completada */}
    </View>
  );
	
	
 return (
    <View style={styles.container}>
      {/* Header / Bienvenida */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>¡Bienvenido, {username}!</Text>
        <Text style={styles.dateText}>{format(new Date(), 'EEEE, d MMMM')}</Text>
      </View>

      {/* Reloj y fichaje */}
      <View style={styles.clockInContainer}>
        <Text style={styles.currentTime}>{currentTime}</Text>
         <Button
                      title={hasClockedInToday ? 'Fichado' : 'Fichar'}
               onPress={handleClockIn}
          disable={hasClockedInToday}
             />
      </View>

      {/* Lista de asignaciones */}
      <View style={styles.assignmentsContainer}>
        <Text style={styles.sectionTitle}>Asignaciones de hoy</Text>
        {assignments && assignments.length === 0 ? (
          <Text style={styles.noAssignmentsText}>No tienes tareas hoy 🎉</Text>
        ) : (
          <FlatList
            data={assignments}
            keyExtractor={item => item.getId().getValue()}
            renderItem={renderAssignment}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 16,
    color: '#555',
  },
  clockInContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  currentTime: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  assignmentsContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  noAssignmentsText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 16,
  },
  assignmentCard: {
    padding: 12,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    marginBottom: 12,
  },
  assignmentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  assignmentTime: {
    fontSize: 14,
    color: '#555',
  },
});

export default EmployeeHomeScreen;
