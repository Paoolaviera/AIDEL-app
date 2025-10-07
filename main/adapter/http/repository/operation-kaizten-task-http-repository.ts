import {
  type ApiError,
  type DataError,
  Either,
  MinIOPath,
  type Operation,
  OperationName,
  ScenarioName,
  Task,
  TaskName,
  http,
} from '@kaizten/kaizten-typescript';
import { useAuth } from '../../react-native/context/AuthContext';
import {
  OperationKaiztenTaskJsonResponse,
  OperationKaiztenTaskRepository,
  TaskKaiztenTaskJsonResponse,
} from '@kaizten/aidel_core-typescript';

export class OperationKaiztenTaskHttpRepository
  implements OperationKaiztenTaskRepository
{
  private readonly API_URL = `${process.env.EXPO_PUBLIC_KAIZTEN_TASK_URL}operations`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  constructor() {
    this.headers.append('Authorization', `Bearer ${this.keycloak?.token}`);
    this.headers.append('Content-Type', 'application/json');
  }

  public async readByName(
    name: OperationName
  ): Promise<Either<DataError, Operation>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/name/${name.getValue()}`;

    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: OperationKaiztenTaskJsonResponse) => {
              resolve(
                Either.right(OperationKaiztenTaskJsonResponse.toOperation(data))
              );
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

  public async readByScenario(
    name: ScenarioName
  ): Promise<Either<DataError, Operation[]>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `?and=scenario%7Ceq%7C${name.getValue()}`;

    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: OperationKaiztenTaskJsonResponse[]) => {
              resolve(
                Either.right(
                  data.map(OperationKaiztenTaskJsonResponse.toOperation)
                )
              );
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

  public async runOperation(
    taskName: TaskName,
    operationName: OperationName,
    inputFileNames: MinIOPath[]
  ): Promise<Either<DataError, Task>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

    console.log('RUN OPERATION');

    const url = this.API_URL + `/${operationName.getValue()}`;

    const body = {
      name: taskName.getValue(),
      inputFileNames: inputFileNames.map(path => path.getValue()),
      timeout: 3000,
    };

    return new Promise(resolve => {
      http
        .post(url, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: TaskKaiztenTaskJsonResponse) => {
              resolve(Either.right(TaskKaiztenTaskJsonResponse.toTask(data)));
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
