import { OperationKaiztenTaskHttpRepository } from '@/main/adapter/http/repository/operation-kaizten-task-http-repository';
import { ReadOperationKaiztenTaskService } from '@kaizten/aidel_core-typescript';
import { Operation, ScenarioName } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchAllOperationByScenario(name: ScenarioName) {
  const [operations, setOperations] = useState<Operation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const readOperationService = new ReadOperationKaiztenTaskService(
    new OperationKaiztenTaskHttpRepository()
  );

  const fetchOperations = useCallback(async () => {
    setLoading(true);
    try {
      const result = await readOperationService.readByScenario(name);
      result.fold(
        error => {
          console.error('Error fetching operations:', error);
          setError('No se pudieron cargar las operaciones');
        },
        data => {
          setOperations(data);
        }
      );
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    void fetchOperations();
  }, [fetchOperations]);

  return {
    operations,
    loading,
    error,
    refetch: fetchOperations,
  };
}
