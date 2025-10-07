import { AssignmentHttpRepository } from '@/main/adapter/http/repository/assignment-http-repository';
import {
  Assignment,
  ReadAssignmentService,
} from '@kaizten/aidel_core-typescript';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchAssignmentByEmployee(
  employeeId?: KaiztenUUID,
  filters?: string
) {
  const [assignments, setAssignments] = useState<Assignment[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const assignmentService = new ReadAssignmentService(
    new AssignmentHttpRepository()
  );

  const fetchAssignments = useCallback(async () => {
    if (!employeeId) {
      // 👇 Si no hay id todavía, limpio el estado y no llamo al backend
      setAssignments(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await assignmentService.readByEmployee(
        employeeId,
        filters
      );
      result.fold(
        err => {
          console.error('Error fetching Assignments:', err);
          setError('No se pudo cargar las tareas');
          setAssignments(null);
        },
        data => {
          if (data) {
            setAssignments(data);
          } else {
            setError('Tareas no encontradas');
            setAssignments(null);
          }
        }
      );
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  useEffect(() => {
    void fetchAssignments();
  }, [fetchAssignments]);

  return { assignments, loading, error, fetchAssignments };
}
