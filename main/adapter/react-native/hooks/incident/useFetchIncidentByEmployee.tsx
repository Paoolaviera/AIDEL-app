import { IncidentHttpRepository } from '@/main/adapter/http/repository/incident-http-repository';
import { Incident, ReadIncidentService } from '@kaizten/aidel_core-typescript';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchIncidentByEmployee(
  employeeId?: KaiztenUUID,
  page = 1,
  size = 10
) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalElements, setTotalElements] = useState(0);

  const incidentService = new ReadIncidentService(new IncidentHttpRepository());

  const fetchIncidents = useCallback(async () => {
    if (!employeeId) {
      setIncidents([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await incidentService.readIncidentsByEmployee(
        employeeId,
        page + 1,
        size
      );
      result.fold(
        err => {
          console.error('Error fetching Incidents:', err);
          setError('No se pudo cargar las incidencias');
          setIncidents([]);
        },
        data => {
          if (data) {
            setIncidents(data.incidents);
            setTotalElements(data.totalItems);
          } else {
            setError('Incidencias no encontradas');
            setIncidents([]);
          }
        }
      );
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  useEffect(() => {
    void fetchIncidents();
  }, [fetchIncidents]);

  return { incidents, loading, error, fetchIncidents, totalElements };
}
