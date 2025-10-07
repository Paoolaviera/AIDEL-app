import {
  Either,
  type DataError,
  http,
  type ApiError,
  KaiztenUUID,
  KaiztenJWTPreferredUsername,
} from '@kaizten/kaizten-typescript';
import { useAuth } from '../../react-native/context/AuthContext';
import {
  Employee,
  EmployeeJsonRequest,
  EmployeeJsonResponse,
  EmployeesResponse,
  EmployeeStatistics,
  BulkEmployeeJsonResponse,
  EmployeeRepository,
} from '@kaizten/aidel_core-typescript';

export class EmployeeHttpRepository implements EmployeeRepository {
  private readonly API_URL = `${process.env.EXPO_PUBLIC_APP_API_URL}employees`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  constructor() {
    this.headers.append('Authorization', `Bearer ${this.keycloak?.token}`);
    this.headers.append('Content-Type', 'application/json');
  }

  public async readEmployees(
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, EmployeesResponse>> {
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
            response.json().then((data: EmployeeJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'Total-Count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'Pagination-Count'
              ) as string);
              const convertedData: Employee[] = [];
              data.forEach(employee => {
                convertedData.push(EmployeeJsonResponse.toEmployee(employee));
              });
              const employeesResponse: EmployeesResponse = {
                employees: convertedData,
                totalItems: totalItems,
                paginationCount: paginationCount,
              };
              resolve(Either.right(employeesResponse));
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

  public async readAllEmployees(
    filters?: string
  ): Promise<Either<DataError, EmployeesResponse>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = this.API_URL + '/all';
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: EmployeeJsonResponse[]) => {
              const convertedData: Employee[] = [];
              data.forEach(employee => {
                convertedData.push(EmployeeJsonResponse.toEmployee(employee));
              });
              const employeesResponse: EmployeesResponse = {
                employees: convertedData,
                totalItems: 0,
                paginationCount: 0,
              };
              resolve(Either.right(employeesResponse));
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

  public async readById(id: KaiztenUUID): Promise<Either<DataError, Employee>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: EmployeeJsonResponse) => {
              resolve(Either.right(EmployeeJsonResponse.toEmployee(data)));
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

  public async readEmployeeByUsername(
    username: KaiztenJWTPreferredUsername
  ): Promise<Either<DataError, Employee>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `?and=username%7Ceq%7C${username.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: EmployeeJsonResponse[]) => {
              if (data.length > 0) {
                resolve(Either.right(EmployeeJsonResponse.toEmployee(data[0])));
              } else {
                resolve(
                  Either.left({
                    kind: 'ApiError',
                    status: 404,
                    error: 'Not Found',
                    path: url,
                    message: `Employee with username ${username.getValue()} not found`,
                    timestamp: new Date().toISOString(),
                  })
                );
              }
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
    employee: Employee
  ): Promise<Either<DataError, Employee>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const body: EmployeeJsonRequest = EmployeeJsonRequest.toRequest(employee);
    return new Promise(resolve => {
      http
        .post(this.API_URL, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: EmployeeJsonResponse) => {
              resolve(Either.right(EmployeeJsonResponse.toEmployee(data)));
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

  public async createEmployees(
    employees: Employee[]
  ): Promise<Either<DataError, Employee[]>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const employeesJSON: EmployeeJsonRequest[] = [];
    employees.forEach(employee => {
      employeesJSON.push(EmployeeJsonRequest.toRequest(employee));
    });
    return new Promise(resolve => {
      http
        .post(this.API_URL + '/bulk', employeesJSON, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: EmployeeJsonResponse[]) => {
              const convertedData: Employee[] = [];
              data.forEach(employee => {
                convertedData.push(EmployeeJsonResponse.toEmployee(employee));
              });
              resolve(Either.right(convertedData));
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

  public async delete(id: KaiztenUUID): Promise<Either<DataError, Employee>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .delete(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: EmployeeJsonResponse) => {
              resolve(Either.right(EmployeeJsonResponse.toEmployee(data)));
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
    employee: Employee
  ): Promise<Either<DataError, Employee>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;
    const body = EmployeeJsonRequest.toRequest(employee);
    console.log('Updating employee with body:', body);
    return new Promise(resolve => {
      http
        .put(url, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: EmployeeJsonResponse) => {
              resolve(Either.right(EmployeeJsonResponse.toEmployee(data)));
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

  public async readBulkEmployees(
    ids: KaiztenUUID[]
  ): Promise<Either<DataError, Employee[]>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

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

  private buildUrlWithIds(base: string, ids: string[]): string {
    return ids.length > 0 ? `${base}?ids=${ids.join(',')}` : base;
  }

  private async handleApiResponse(
    response: Response,
    url: string
  ): Promise<Either<DataError, Employee[]>> {
    if (!response.ok) {
      const data = (await response.json()) as ApiError;
      data.kind = 'ApiError';
      return Either.left(data);
    }

    const data = (await response.json()) as BulkEmployeeJsonResponse[];
    const convertedData: Employee[] = [];
    const noRecoveredEmployees: BulkEmployeeJsonResponse[] = [];

    data.forEach(employee => {
      if (employee.status === 'RECOVERED') {
        convertedData.push(EmployeeJsonResponse.toEmployee(employee.employee!));
      } else {
        noRecoveredEmployees.push(employee);
      }
    });

    if (noRecoveredEmployees.length > 0) {
      return Either.left({
        kind: 'ApiError',
        status: 404,
        error: 'Not Found',
        path: url,
        message: noRecoveredEmployees
          .map(employee => employee.details)
          .join(', '),
        timestamp: new Date().toISOString(),
      });
    }

    return Either.right(convertedData);
  }

  public async readStatistics(
    filters?: string
  ): Promise<Either<DataError, EmployeeStatistics>> {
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
            response.json().then((data: EmployeeStatistics) => {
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
  ): Promise<Either<DataError, EmployeeStatistics>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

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

      const data = (await response.json()) as EmployeeStatistics;

      return Either.right(data);
    } catch (error) {
      return Either.left({ kind: 'UnexpectedError', message: error as Error });
    }
  }
}
