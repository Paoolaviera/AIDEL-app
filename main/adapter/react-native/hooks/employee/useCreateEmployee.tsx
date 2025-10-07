import { EmployeeHttpRepository } from '@/main/adapter/http/repository/employee-http-repository';
import {
  CreateEmployeeService,
  Employee,
} from '@kaizten/aidel_core-typescript';
import { useState } from 'react';

export function useCreateEmployee() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createEmployeeService = new CreateEmployeeService(
    new EmployeeHttpRepository()
  );

  const createEmployee = async (
    employee: Employee
  ): Promise<Employee | undefined> => {
    setLoading(true);
    setError(null);
    let employeeCreated: Employee | undefined = undefined;
    try {
      const result = await createEmployeeService.create(employee);
      result.fold(
        error => {
          console.error('Error creating employee:', error);
          setError('No se pudo crear el empleado');
        },
        data => {
          employeeCreated = data;
        }
      );
    } finally {
      setLoading(false);
    }
    return employeeCreated;
  };

  return { createEmployee, loading, error };
}
