import {
  Either,
  type DataError,
  http,
  type ApiError,
  KaiztenUUID,
  KaiztenIso8601Duration,
} from '@kaizten/kaizten-typescript';

import {
  BulkTaskJsonResponse,
  Group,
  TaskJsonResponse,
  TaskName,
  TaskRepository,
  TasksResponse,
  TaskStatistics,
  Task,
} from '@kaizten/aidel_core-typescript';

/**
 * Repositorio HTTP de Tasks.
 * Acepta opcionalmente un getter de token para construir el header Authorization
 * sin violar las reglas de Hooks (no usamos hooks dentro de clases).
 */
export class TaskHttpRepository implements TaskRepository {
  private readonly API_URL = `${process.env.EXPO_PUBLIC_APP_API_URL}tasks`;
  private headers: Headers = new Headers();
  private getToken?: () => string | undefined;

  constructor(getToken?: () => string | undefined) {
    this.getToken = getToken;
    this.headers.append('Content-Type', 'application/json');
  }

  /** Refresca el header Authorization si hay token */
  private setAuthHeader() {
    const token = this.getToken?.();
    if (token) {
      this.headers.set('Authorization', `Bearer ${token}`);
    } else {
      this.headers.delete('Authorization');
    }
  }

  public async readAllTasks(
    filters?: string
  ): Promise<Either<DataError, TasksResponse>> {
    this.setAuthHeader();

    let url = this.API_URL + '/all';
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: TaskJsonResponse[]) => {
              const convertedData: Task[] = data.map(task =>
                TaskJsonResponse.toTask(task)
              );
              const operationsResponse: TasksResponse = {
                tasks: convertedData,
                totalItems: 0,
                paginationCount: 0,
              };
              resolve(Either.right(operationsResponse));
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

  public async readTasks(
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, TasksResponse>> {
    this.setAuthHeader();

    let url = this.API_URL;
    if (page != undefined && rowsPerPage != undefined) {
      url += `?page=${page}&size=${rowsPerPage}`;
    }
    if (filters != undefined) {
      url += `${page != undefined ? '&' : '?'}${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: TaskJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'total-count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'pagination-count'
              ) as string);
              const convertedData: Task[] = data.map(task =>
                TaskJsonResponse.toTask(task)
              );
              const operationsResponse: TasksResponse = {
                tasks: convertedData,
                totalItems,
                paginationCount,
              };
              resolve(Either.right(operationsResponse));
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
    this.setAuthHeader();

    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: TaskJsonResponse) => {
              resolve(Either.right(TaskJsonResponse.toTask(data)));
            });
          } else {
            response.json().then((error: ApiError) => {
              error.kind = 'ApiError';
              resolve(Either.left(error));
            });
          }
        })
        .catch(error => {
          resolve(Either.left({ kind: 'UnexpectedError', message: error }));
        });
    });
  }

  public async readByName(name: TaskName): Promise<Either<DataError, Task>> {
    this.setAuthHeader();

    const url = this.API_URL + `/name/${name.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: TaskJsonResponse) => {
              resolve(Either.right(TaskJsonResponse.toTask(data)));
            });
          } else {
            response.json().then((error: ApiError) => {
              error.kind = 'ApiError';
              resolve(Either.left(error));
            });
          }
        })
        .catch(error => {
          resolve(Either.left({ kind: 'UnexpectedError', message: error }));
        });
    });
  }

  // ---------- Métodos de escritura requeridos por TaskRepository ----------
  // Stubs para compilar (si no los usas aún). Implementa cuando el back esté listo.

  async create(..._args: any[]): Promise<Either<DataError, Task>> {
    return Either.left({
      kind: 'UnexpectedError',
      message: new Error('TaskHttpRepository.create not implemented'),
    });
  }

  async createTasks(..._args: any[]): Promise<Either<DataError, Task[]>> {
    return Either.left({
      kind: 'UnexpectedError',
      message: new Error('TaskHttpRepository.createTasks not implemented'),
    });
  }

  async delete(..._args: any[]): Promise<Either<DataError, Task>> {
    return Either.left({
      kind: 'UnexpectedError',
      message: new Error('TaskHttpRepository.delete not implemented'),
    });
  }

  async update(..._args: any[]): Promise<Either<DataError, Task>> {
    return Either.left({
      kind: 'UnexpectedError',
      message: new Error('TaskHttpRepository.update not implemented'),
    });
  }
  // ----------------------------------------------------------------------

  public async readBulkTasks(
    ids: KaiztenUUID[]
  ): Promise<Either<DataError, Task[]>> {
    this.setAuthHeader();

    const idsString = ids.map(id => id.getValue());
    const url = this.buildUrlWithIds(this.API_URL + '/bulk', idsString);
    const isGetRequest = ids.length * 36 < 2000;

    try {
      const response = isGetRequest
        ? await http.get(url, this.headers)
        : await http.post(this.API_URL + '/bulk', idsString, this.headers);

      return this.handleApiResponse(response, url);
    } catch (error) {
      return Either.left({ kind: 'UnexpectedError', message: error as Error });
    }
  }

  public async readTaskGroups(): Promise<Either<DataError, Group[]>> {
    this.setAuthHeader();

    const url = this.API_URL + '/groups';
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: string[]) => {
              resolve(Either.right(data.map(group => new Group(group))));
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

  private buildUrlWithIds(base: string, ids: string[]): string {
    return ids.length > 0 ? `${base}?ids=${ids.join(',')}` : base;
    }

  private async handleApiResponse(
    response: Response,
    url: string
  ): Promise<Either<DataError, Task[]>> {
    if (!response.ok) {
      const data = (await response.json()) as ApiError;
      data.kind = 'ApiError';
      return Either.left(data);
    }

    const data = (await response.json()) as BulkTaskJsonResponse[];
    const convertedData: Task[] = [];
    const noRecoveredTasks: BulkTaskJsonResponse[] = [];

    data.forEach(task => {
      if (task.status === 'RECOVERED' || task.status === 'CREATED') {
        convertedData.push(TaskJsonResponse.toTask(task.task!));
      } else {
        noRecoveredTasks.push(task);
      }
    });

    if (noRecoveredTasks.length > 0) {
      return Either.left({
        kind: 'ApiError',
        status: 404,
        error: 'Not Found',
        path: url,
        message: noRecoveredTasks.map(task => task.details).join(', '),
        timestamp: new Date().toISOString(),
      });
    }

    return Either.right(convertedData);
  }

  public async readStatistics(
    filters?: string
  ): Promise<Either<DataError, TaskStatistics>> {
    this.setAuthHeader();

    let url = this.API_URL + '/statistics';
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: TaskStatistics) => {
              resolve(Either.right(data));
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

  public async readStatisticsByIds(
    ids: KaiztenUUID[]
  ): Promise<Either<DataError, TaskStatistics>> {
    this.setAuthHeader();

    const idsString = ids.map(id => id.getValue());
    const url = this.buildUrlWithIds(
      this.API_URL + '/bulk/statistics',
      idsString
    );
    const isGetRequest = ids.length * 36 < 2000;

    try {
      const response = isGetRequest
        ? await http.get(url, this.headers)
        : await http.post(
            this.API_URL + '/bulk/statistics',
            idsString,
            this.headers
          );

      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        data.kind = 'ApiError';
        return Either.left(data);
      }

      const data = (await response.json()) as TaskStatistics;
      return Either.right(data);
    } catch (error) {
      return Either.left({ kind: 'UnexpectedError', message: error as Error });
    }
  }

  // Este método tiene que ser revisado cuando se defina en el back-end una manera alternativa para almacenar las taskRelations
  public async readTaskTravelTimeById(
    id: KaiztenUUID
  ): Promise<Either<DataError, KaiztenIso8601Duration>> {
    this.setAuthHeader();

    const url =
      process.env.VITE_APP_API_URL +
      `task-relations/task-target/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: any) => {
              resolve(Either.right(new KaiztenIso8601Duration(data.duration)));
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
