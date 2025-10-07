import {
  type ApiError,
  type DataError,
  Either,
  http,
  KaiztenUUID,
  Task,
} from '@kaizten/kaizten-typescript';
import { useAuth } from '../../react-native/context/AuthContext';

import {
  TaskKaiztenTaskJsonResponse,
  TaskKaiztenTaskRepository,
  TasksKaiztenTaskResponse,
} from '@kaizten/aidel_core-typescript';

export class TaskKaiztenTaskHttpRepository
  implements TaskKaiztenTaskRepository
{
  private readonly API_URL = `${process.env.EXPO_PUBLIC_KAIZTEN_TASK_URL}tasks`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  constructor() {
    this.headers.append('Authorization', `Bearer ${this.keycloak?.token}`);
    this.headers.append('Content-Type', 'application/json');
  }

  public async readTasks(
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, TasksKaiztenTaskResponse>> {
    let url = this.API_URL;
    if (page != undefined && rowsPerPage != undefined) {
      url += `?page=${page}&size=${rowsPerPage}`;
    }
    if (filters != undefined) {
      url += `&${filters}`;
    }

    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: TaskKaiztenTaskJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'total-count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'pagination-count'
              ) as string);
              const convertedData: Task[] = [];
              data.forEach(task => {
                convertedData.push(TaskKaiztenTaskJsonResponse.toTask(task));
              });
              const TaskTasksResponse: TasksKaiztenTaskResponse = {
                tasks: convertedData,
                totalItems: totalItems,
                paginationCount: paginationCount,
              };
              resolve(Either.right(TaskTasksResponse));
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

  public async readById(id: KaiztenUUID): Promise<Either<DataError, Task>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;

    return new Promise(resolve => {
      http
        .get(url, this.headers)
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

  public async delete(id: KaiztenUUID): Promise<Either<DataError, Task>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .delete(url, this.headers)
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
