import { TaskHttpRepository } from '@/main/adapter/http/repository/task-http-repository';
import { ReadTaskService, Task } from '@kaizten/aidel_core-typescript';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchTaskById(id: KaiztenUUID) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const taskService = new ReadTaskService(new TaskHttpRepository());

  const fetchTask = useCallback(async () => {
    setLoading(true);
    try {
      const result = await taskService.readById(id);
      result.fold(
        error => {
          console.error('Error fetching task:', error);
          setError('No se pudo cargar la tarea');
        },
        data => (data ? setTask(data) : setError('Tarea no encontrada'))
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetchTask();
  }, [fetchTask]);

  return { task, loading, error, fetchTask };
}
