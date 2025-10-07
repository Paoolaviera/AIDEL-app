import { IncidentHttpRepository } from '@/main/adapter/http/repository/incident-http-repository';
import { ReadIncidentService, Incident } from '@kaizten/aidel_core-typescript';
import { useEffect, useState, useCallback } from 'react';

export function useFetchAllIncidentsPaginableWithFilters(page = 1, size = 10) {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const incidentService = new ReadIncidentService(new IncidentHttpRepository());

  const fetchIncidents = useCallback(async () => {
    setLoading(true);
    try {
      const result = await incidentService.readIncidents(page + 1, size);
      result.fold(
        error => {
          console.error('Error fetching incidents:', error);
          setError('No se pudieron cargar las incidencias');
        },
        data => {
          setIncidents(data.incidents);
          setTotalElements(data.totalItems);
        }
      );
    } finally {
      setLoading(false);
    }
  }, [page, size]);

  useEffect(() => {
    void fetchIncidents();
  }, [fetchIncidents]);

  return {
    incidents,
    totalElements,
    loading,
    error,
    refetch: fetchIncidents,
  };
}
