import { DataKaiztenTaskHttpRepository } from '@/main/adapter/http/repository/data-kaizten-task-http-repository';
import { UploadFileKaiztenTaskService } from '@kaizten/aidel_core-typescript';
import { MinIOPath } from '@kaizten/kaizten-typescript';
import { useCallback, useState } from 'react';

export function useUploadInstance() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [instanceMinIOPath, setInstanceMinIOPath] = useState<MinIOPath | null>(
    null
  );
  const uploadInstanceService = new UploadFileKaiztenTaskService(
    new DataKaiztenTaskHttpRepository()
  );

  const uploadInstance = useCallback(
    async (instanceName: string, instance: object) => {
      setLoading(true);
      setError(null);
      try {
        const formData = new FormData();
        const jsonData = JSON.stringify(instance);
        formData.append(
          'file',
          new Blob([jsonData], { type: 'application/json' }),
          instanceName + '.json'
        );

        const result = await uploadInstanceService.uploadFile(
          instanceName,
          formData
        );

        return result.fold(
          error => {
            console.error('Error uploading instance:', error);
            setError('No se pudo subir la instancia');
            return null;
          },
          _ => {
            const minioPath = new MinIOPath(
              `aidel-instances/${instanceName}.json`
            );
            setInstanceMinIOPath(minioPath);
            return minioPath;
          }
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { uploadInstance, loading, error };
}
