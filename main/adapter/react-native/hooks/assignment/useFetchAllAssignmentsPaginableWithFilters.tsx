import { AssignmentHttpRepository } from '@/main/adapter/http/repository/assignment-http-repository';
import { ReadAssignmentService, Assignment } from '@kaizten/aidel_core-typescript';
import { useEffect, useState, useCallback } from 'react';

export function useFetchAllAssignmentsPaginableWithFilters(
  page = 1,
  size = 10,
  filters?: string
) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const assignmentService = new ReadAssignmentService(new AssignmentHttpRepository());

  const fetchAssignments = useCallback(async () => {
    setLoading(true);
    try {
      const result = await assignmentService.readAssignments(page + 1, size, filters);
      result.fold(
        error => {
          console.error('Error fetching assignments:', error);
          setError('No se pudieron cargar las asignaciones');
        },
        data => {
          setAssignments(data.assignments);
          setTotalElements(data.totalItems);
        }
      );
    } finally {
      setLoading(false);
    }
  }, [page, size, filters]);

  useEffect(() => {
    void fetchAssignments();
  }, [fetchAssignments]);

  return {
    assignments,
    totalElements,
    loading,
    error,
    refetch: fetchAssignments,
  };
}
