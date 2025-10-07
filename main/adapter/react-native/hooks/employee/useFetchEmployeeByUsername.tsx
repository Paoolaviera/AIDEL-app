import { EmployeeHttpRepository } from '@/main/adapter/http/repository/employee-http-repository';
import { ReadEmployeeService, Employee } from '@kaizten/aidel_core-typescript';
import { KaiztenJWTPreferredUsername } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchEmployeeByUsername(
  username: KaiztenJWTPreferredUsername
) {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const employeeService = new ReadEmployeeService(new EmployeeHttpRepository());

  const fetchEmployee = useCallback(async () => {
    setLoading(true);
    try {
      const result = await employeeService.readEmployeeByUsername(username);
      result.fold(
        error => {
          console.error('Error fetching Employee:', error);
          setError('No se pudo cargar el empleado');
        },
        data => (data ? setEmployee(data) : setError('Empleado no encontrado'))
      );
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    void fetchEmployee();
  }, [fetchEmployee]);

  return { employee, loading, error, fetchEmployee };
}
