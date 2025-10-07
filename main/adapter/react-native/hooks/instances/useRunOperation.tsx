import { OperationKaiztenTaskHttpRepository } from '@/main/adapter/http/repository/operation-kaizten-task-http-repository';
import { RunOperationKaiztenTaskService } from '@kaizten/aidel_core-typescript';
import {
  MinIOPath,
  OperationName,
  Task,
  TaskName,
} from '@kaizten/kaizten-typescript';
import { useCallback, useState } from 'react';

export function useRunOperation() {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runOperationService = new RunOperationKaiztenTaskService(
    new OperationKaiztenTaskHttpRepository()
  );

  const runOperation = useCallback(
    async (
      taskName: TaskName,
      operationName: OperationName,
      inputFileNames: MinIOPath[]
    ) => {
      setLoading(true);
      setError(null);
      try {
        const result = await runOperationService.runOperation(
          taskName,
          operationName,
          inputFileNames
        );
        result.fold(
          error => {
            console.error('Error running operation:', error);
            setError('No se pudo ejecutar la operación');
          },
          data => {
            setTask(data);
          }
        );
      } finally {
        setLoading(false);
      }
    },
    [runOperationService]
  );

  return {
    task,
    loading,
    error,
    runOperation,
  };
}
