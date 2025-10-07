import { AssignmentHttpRepository } from '@/main/adapter/http/repository/assignment-http-repository';
import {
  Assignment,
  CreateAssignmentService,
} from '@kaizten/aidel_core-typescript';
import { useState } from 'react';

export function useCreateAssignments() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createAssignmentService = new CreateAssignmentService(
    new AssignmentHttpRepository()
  );

  const createAssignments = async (assignments: Assignment[]) => {
    setLoading(true);
    setError(null);
    try {
      const result =
        await createAssignmentService.createAssignments(assignments);

      result.fold(
        err => {
          console.error('Error creating assignments:', err);
          setError('No se pudieron crear las asignaciones');
        },
        data => {
          setLoading(false);
          return data;
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return { createAssignments, loading, error };
}
