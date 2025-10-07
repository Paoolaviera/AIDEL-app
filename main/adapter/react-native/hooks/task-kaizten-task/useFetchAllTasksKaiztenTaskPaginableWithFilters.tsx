import { TaskKaiztenTaskHttpRepository } from '@/main/adapter/http/repository/task-kaizten-task-repository';
import { ReadTaskKaiztenTaskService } from '@kaizten/aidel_core-typescript';
import { Task } from '@kaizten/kaizten-typescript';
import { useEffect, useState, useCallback } from 'react';

export function useFetchAllTasksKaiztenTaskPaginableWithFilters(
  page = 1,
  size = 10,
  filters?: string
) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const taskService = new ReadTaskKaiztenTaskService(
    new TaskKaiztenTaskHttpRepository()
  );

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const result = await taskService.readTasks(page + 1, size, filters);
      result.fold(
        error => {
          console.error('Error fetching tasks:', error);
          setError('No se pudieron cargar las tareas');
        },
        data => {
          setTasks(data.tasks);
          setTotalElements(data.totalItems);
        }
      );
    } finally {
      setLoading(false);
    }
  }, [page, size, filters]);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  return {
    tasks,
    totalElements,
    loading,
    error,
    refetch: fetchTasks,
  };
}
