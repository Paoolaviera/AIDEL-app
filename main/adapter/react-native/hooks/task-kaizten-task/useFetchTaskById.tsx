import { TaskKaiztenTaskHttpRepository } from '@/main/adapter/http/repository/task-kaizten-task-repository';
import { ReadTaskKaiztenTaskService } from '@kaizten/aidel_core-typescript';
import { KaiztenUUID, Task } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchTaskKaiztenTaskById(id: KaiztenUUID) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const taskService = new ReadTaskKaiztenTaskService(
    new TaskKaiztenTaskHttpRepository()
  );

  const fetchTaskKaiztenTask = useCallback(async () => {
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
    void fetchTaskKaiztenTask();
  }, [fetchTaskKaiztenTask]);

  return { task, loading, error, fetchTaskKaiztenTask };
}
