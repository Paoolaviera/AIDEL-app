import {
  Either,
  type DataError,
  type ApiError,
} from '@kaizten/kaizten-typescript';
import { useAuth } from '../../react-native/context/AuthContext';
import { DataKaiztenTaskRepository } from '@kaizten/aidel_core-typescript';

export class DataKaiztenTaskHttpRepository
  implements DataKaiztenTaskRepository
{
  private readonly API_URL = `${process.env.EXPO_PUBLIC_KAIZTEN_TASK_URL}data`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  public async uploadFile(
    name: string,
    file: FormData
  ): Promise<Either<DataError, object>> {
    const url = this.API_URL + '/aidel-instances';

    const headers = new Headers();
    headers.append('Authorization', `Bearer ${this.keycloak?.token}`);

    return new Promise(resolve => {
      fetch(url, {
        method: 'POST',
        headers: headers,
        body: file,
      })
        .then(response => {
          if (response.ok) {
            response.json().then((data: object) => {
              const instance: object = JSON.parse(JSON.stringify(data));
              resolve(Either.right(instance));
            });
          } else {
            response.json().then((data: ApiError) => {
              data.kind = 'ApiError';
              resolve(Either.left(data));
            });
          }
        })
        .catch(error => {
          resolve(Either.left({ kind: 'UnexpectedError', message: error }));
        });
    });
  }

  public async update(
    bucketName: string,
    file: FormData
  ): Promise<Either<DataError, object>> {
    const url = this.API_URL + `/${bucketName}`;

    const headers = new Headers();
    headers.append('Authorization', `Bearer ${this.keycloak?.token}`);

    return new Promise(resolve => {
      fetch(url, {
        method: 'PUT',
        headers: headers,
        body: file,
      })
        .then(response => {
          if (response.ok) {
            response.json().then((data: object) => {
              const instance: object = JSON.parse(JSON.stringify(data));
              resolve(Either.right(instance));
            });
          } else {
            response.json().then((data: ApiError) => {
              data.kind = 'ApiError';
              resolve(Either.left(data));
            });
          }
        })
        .catch(error => {
          resolve(Either.left({ kind: 'UnexpectedError', message: error }));
        });
    });
  }
}
