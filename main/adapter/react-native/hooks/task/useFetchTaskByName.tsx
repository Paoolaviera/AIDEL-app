import { TaskHttpRepository } from '@/main/adapter/http/repository/task-http-repository';
import {
  ReadTaskService,
  Task,
  TaskName,
} from '@kaizten/aidel_core-typescript';
import { useCallback, useState } from 'react';

export function useFetchTaskByName() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const taskService = new ReadTaskService(new TaskHttpRepository());

  const fetchTaskByName = useCallback(
    async (name: TaskName): Promise<Task | undefined> => {
      setLoading(true);
      let fetchedTask: Task | undefined = undefined;
      try {
        const result = await taskService.readByName(name);
        result.fold(
          error => {
            console.error('Error fetching task:', error);
            setError('No se pudo cargar la tarea');
          },
          data => {
            if (data) {
              fetchedTask = data;
            } else {
              setError('Tarea no encontrada');
            }
          }
        );
      } finally {
        setLoading(false);
      }
      return fetchedTask;
    },
    [taskService]
  );

  return { loading, error, fetchTaskByName };
}
