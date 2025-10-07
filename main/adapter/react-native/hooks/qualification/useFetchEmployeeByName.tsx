import { QualificationHttpRepository } from '@/main/adapter/http/repository/qualification-http-repository';
import {
  Qualification,
  QualificationName,
  ReadQualificationService,
} from '@kaizten/aidel_core-typescript';
import { useCallback, useState } from 'react';

export function useFetchQualificationByName() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const employeeService = new ReadQualificationService(
    new QualificationHttpRepository()
  );

  const fetchQualificationByName = useCallback(
    async (name: QualificationName): Promise<Qualification | undefined> => {
      setLoading(true);
      let qualification: Qualification | undefined = undefined;
      try {
        const filter = `and=name%7Ceq%7C${name.getValue()}`;

        const result = await employeeService.readQualifications(1, 10, filter);
        result.fold(
          error => {
            console.error('Error fetching Qualification:', error);
            setError('No se pudo cargar la calificación');
          },
          data => {
            if (data && data.qualifications && data.qualifications.length > 0) {
              qualification = data.qualifications[0];
            } else {
              setError('Calificación no encontrada');
            }
          }
        );
      } finally {
        setLoading(false);
      }
      return qualification;
    },
    []
  );

  return { loading, error, fetchQualificationByName };
}
