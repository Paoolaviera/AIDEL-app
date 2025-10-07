import { IncidentHttpRepository } from '@/main/adapter/http/repository/incident-http-repository';
import { ReadIncidentService, Incident } from '@kaizten/aidel_core-typescript';
import { KaiztenUUID } from '@kaizten/kaizten-typescript';
import { useCallback, useEffect, useState } from 'react';

export function useFetchIncidentById(id: KaiztenUUID) {
  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const incidentService = new ReadIncidentService(new IncidentHttpRepository());

  const fetchIncident = useCallback(async () => {
    setLoading(true);
    try {
      const result = await incidentService.readById(id);
      result.fold(
        error => {
          console.error('Error fetching incident:', error);
          setError('No se pudo cargar la tarea');
        },
        data => (data ? setIncident(data) : setError('Tarea no encontrada'))
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetchIncident();
  }, [fetchIncident]);

  return { incident, loading, error, fetchIncident };
}
