import { EmployeeHttpRepository } from '@/main/adapter/http/repository/employee-http-repository';
import {
  ReadEmployeeService,
  Employee,
  EmployeeName,
} from '@kaizten/aidel_core-typescript';
import { useCallback, useState } from 'react';

export function useFetchEmployeeByName() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const employeeService = new ReadEmployeeService(new EmployeeHttpRepository());

  const fetchEmployeeByName = useCallback(
    async (name: EmployeeName): Promise<Employee | undefined> => {
      setLoading(true);
      let employee: Employee | undefined = undefined;
      try {
        const filter = `and=name%7Ceq%7C${name.getValue()}`;

        const result = await employeeService.readEmployees(1, 10, filter);
        result.fold(
          error => {
            console.error('Error fetching Employee:', error);
            setError('No se pudo cargar el empleado');
          },
          data => {
            if (data && data.employees && data.employees.length > 0) {
              employee = data.employees[0];
            } else {
              setError('Empleado no encontrado');
            }
          }
        );
      } finally {
        setLoading(false);
      }
      return employee;
    },
    []
  );

  return { loading, error, fetchEmployeeByName };
}
