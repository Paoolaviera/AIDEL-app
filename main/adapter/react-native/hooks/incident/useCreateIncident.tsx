import { IncidentHttpRepository } from '@/main/adapter/http/repository/incident-http-repository';
import {
  CreateIncidentService,
  Incident,
} from '@kaizten/aidel_core-typescript';
import { useCallback, useState } from 'react';

export function useCreateIncident() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createIncidentService = new CreateIncidentService(
    new IncidentHttpRepository()
  );

  const createIncident = useCallback(
    async (data: Incident) => {
      setLoading(true);
      setError(null);
      try {
        await createIncidentService.create(data);
      } catch (err: any) {
        console.error('Error creating incident:', err);
        setError(err.message || 'No se pudo crear el incidente');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [createIncidentService]
  );

  return { createIncident, loading, error };
}
