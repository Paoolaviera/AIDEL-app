import { AssignmentHttpRepository } from '@/main/adapter/http/repository/assignment-http-repository';
import {
  Assignment,
  ReadAssignmentService,
} from '@kaizten/aidel_core-typescript';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchAssignmentById(id?: KaiztenUUID) {
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const assignmentService = new ReadAssignmentService(
    new AssignmentHttpRepository()
  );

  const fetchAssignment = useCallback(async () => {
    if (!id) return; // 👉 si no hay id, no hacemos fetch
    setLoading(true);
    try {
      const result = await assignmentService.readById(id);
      result.fold(
        err => {
          console.error('Error fetching Assignments:', err);
          setError('No se pudo cargar la asignación');
          setAssignment(null);
        },
        data => {
          if (data) {
            setAssignment(data);
          } else {
            setError('Tareas no encontradas');
            setAssignment(null);
          }
        }
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetchAssignment();
  }, [fetchAssignment]);

  return { assignment, loading, error, fetchAssignment };
}
