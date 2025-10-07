import {
  Either,
  type DataError,
  http,
  type ApiError,
  KaiztenUUID,
} from '@kaizten/kaizten-typescript';

import {
  Incident,
  IncidentJsonRequest,
  IncidentJsonResponse,
  IncidentRepository,
  IncidentsResponse,
  IncidentStatistics,
} from '@kaizten/aidel_core-typescript';
import { useAuth } from '../../react-native/context/AuthContext';

export class IncidentHttpRepository implements IncidentRepository {
  private readonly API_URL = `${process.env.EXPO_PUBLIC_APP_API_URL}incidents`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  constructor() {
    this.headers.append('Authorization', `Bearer ${this.keycloak?.token}`);
    this.headers.append('Content-Type', 'application/json');
  }

  public async readIncidents(
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, IncidentsResponse>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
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
            response.json().then((data: IncidentJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'total-count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'pagination-count'
              ) as string);
              const convertedData: Incident[] = [];
              data.forEach(incident => {
                convertedData.push(IncidentJsonResponse.toIncident(incident));
              });
              const operationsResponse: IncidentsResponse = {
                incidents: convertedData,
                totalItems: totalItems,
                paginationCount: paginationCount,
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

  public async readIncidentsByEmployee(
    employeeId: KaiztenUUID,
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, IncidentsResponse>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = `${this.API_URL}/employee/${employeeId.getValue()}`;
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
            response.json().then((data: IncidentJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'total-count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'pagination-count'
              ) as string);
              const convertedData: Incident[] = [];
              data.forEach(incident => {
                convertedData.push(IncidentJsonResponse.toIncident(incident));
              });
              const operationsResponse: IncidentsResponse = {
                incidents: convertedData,
                totalItems: totalItems,
                paginationCount: paginationCount,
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

  public async readIncidentsByTask(
    taskId: KaiztenUUID,
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, IncidentsResponse>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = `${this.API_URL}/task/${taskId.getValue()}`;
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
            response.json().then((data: IncidentJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'total-count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'pagination-count'
              ) as string);
              const convertedData: Incident[] = [];
              data.forEach(incident => {
                convertedData.push(IncidentJsonResponse.toIncident(incident));
              });
              const operationsResponse: IncidentsResponse = {
                incidents: convertedData,
                totalItems: totalItems,
                paginationCount: paginationCount,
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

  public async readById(id: KaiztenUUID): Promise<Either<DataError, Incident>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: IncidentJsonResponse) => {
              resolve(Either.right(IncidentJsonResponse.toIncident(data)));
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

  public async create(
    incident: Incident
  ): Promise<Either<DataError, Incident>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const body = IncidentJsonRequest.toRequest(incident);
    return new Promise(resolve => {
      http
        .post(this.API_URL, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: IncidentJsonResponse) => {
              resolve(Either.right(IncidentJsonResponse.toIncident(data)));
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

  public async delete(id: KaiztenUUID): Promise<Either<DataError, Incident>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .delete(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: IncidentJsonResponse) => {
              resolve(Either.right(IncidentJsonResponse.toIncident(data)));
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
    id: KaiztenUUID,
    incident: Incident
  ): Promise<Either<DataError, Incident>> {
    const url = `${this.API_URL}/${id.getValue()}`;
    const body = IncidentJsonRequest.toRequest(incident);
    console.log(body);
    return new Promise(resolve => {
      http
        .put(url, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: IncidentJsonResponse) => {
              resolve(Either.right(IncidentJsonResponse.toIncident(data)));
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

  public async readStatistics(
    filters?: string
  ): Promise<Either<DataError, IncidentStatistics>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = this.API_URL + '/statistics';
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: IncidentStatistics) => {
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

  public async readStatisticsByEmployee(
    employeeId: KaiztenUUID,
    filters?: string
  ): Promise<Either<DataError, IncidentStatistics>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = `${this.API_URL}/statistics/employee/${employeeId.getValue()}`;
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: IncidentStatistics) => {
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

  public async readStatisticsByTask(
    taskId: KaiztenUUID,
    filters?: string
  ): Promise<Either<DataError, IncidentStatistics>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = `${this.API_URL}/statistics/task/${taskId.getValue()}`;
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: IncidentStatistics) => {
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
}
