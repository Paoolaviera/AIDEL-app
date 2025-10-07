import { EmployeeHttpRepository } from '@/main/adapter/http/repository/employee-http-repository';
import { ReadEmployeeService, Employee } from '@kaizten/aidel_core-typescript';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchEmployeeById(id: KaiztenUUID) {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const employeeService = new ReadEmployeeService(new EmployeeHttpRepository());

  const fetchEmployee = useCallback(async () => {
    setLoading(true);
    try {
      const result = await employeeService.readById(id);
      result.fold(
        error => {
          console.error('Error fetching employee:', error);
          setError('No se pudo cargar la tarea');
        },
        data => (data ? setEmployee(data) : setError('Tarea no encontrada'))
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetchEmployee();
  }, [fetchEmployee]);

  return { employee, loading, error, fetchEmployee };
}
