import { GenerateInstanceHttpRepository } from '@/main/adapter/http/repository/generate-instance-http-repository';
import { GenerateInstanceService } from '@kaizten/aidel_core-typescript';
import { KaiztenUUID, ScenarioName } from '@kaizten/kaizten-typescript';
import { useCallback, useState } from 'react';

export function useGenerateInstance() {
  const [instance, setInstance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateInstanceService = new GenerateInstanceService(
    new GenerateInstanceHttpRepository()
  );

  const generateInstance = useCallback(
    async (
      scenarioName: ScenarioName,
      startDate: Date,
      endDate: Date,
      tasks: KaiztenUUID[],
      employees?: KaiztenUUID[]
    ) => {
      setLoading(true);
      setError(null);
      try {
        const result = await generateInstanceService.generateInstance(
          scenarioName,
          startDate,
          endDate,
          employees,
          tasks
        );

        result.fold(
          error => {
            console.error('Error generating instance:', error);
            setError('No se pudo generar la instancia');
          },
          data => {
            if (data) {
              setInstance(data.instance);
            } else {
              setError('No se pudo generar la instancia');
            }
          }
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { generateInstance, instance, loading, error };
}
