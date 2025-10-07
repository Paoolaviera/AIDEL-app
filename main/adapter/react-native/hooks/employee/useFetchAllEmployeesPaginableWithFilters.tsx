import { EmployeeHttpRepository } from '@/main/adapter/http/repository/employee-http-repository';
import { ReadEmployeeService, Employee } from '@kaizten/aidel_core-typescript';
import { useEffect, useState, useCallback } from 'react';

export function useFetchAllEmployeesPaginableWithFilters(page = 1, size = 10) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const employeeService = new ReadEmployeeService(new EmployeeHttpRepository());

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const result = await employeeService.readEmployees(page + 1, size);
      result.fold(
        error => {
          console.error('Error fetching employees:', error);
          setError('No se pudieron cargar los empleados');
        },
        data => {
          setEmployees(data.employees);
          setTotalElements(data.totalItems);
        }
      );
    } finally {
      setLoading(false);
    }
  }, [page, size]);

  useEffect(() => {
    void fetchEmployees();
  }, [fetchEmployees]);

  return {
    employees,
    totalElements,
    loading,
    error,
    refetch: fetchEmployees,
  };
}
