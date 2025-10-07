import {
  Assignment,
  AssignmentJsonResponse,
  AssignmentRepository,
  AssignmentsResponse,
  AssignmentStatistics,
  BulkAssignmentJsonResponse,
  QualificationName,
  AssignmentJsonRequest,
} from '@kaizten/aidel_core-typescript';
import {
  Either,
  http,
  KaiztenUUID,
  type ApiError,
  type DataError,
} from '@kaizten/kaizten-typescript';
import { useAuth } from '../../react-native/context/AuthContext';

export class AssignmentHttpRepository implements AssignmentRepository {
  private readonly API_URL = `${process.env.EXPO_PUBLIC_APP_API_URL}assignments`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  constructor() {
    this.headers.append('Authorization', `Bearer ${this.keycloak?.token}`);
    this.headers.append('Content-Type', 'application/json');
  }

  public async readAssignments(
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, AssignmentsResponse>> {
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
            response.json().then(async (data: AssignmentJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'Total-Count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'Pagination-Count'
              ) as string);
              const convertedData: Assignment[] = [];
              data.forEach(assignment => {
                convertedData.push(
                  AssignmentJsonResponse.toAssignment(assignment)
                );
              });

              const assignmentsResponse: AssignmentsResponse = {
                assignments: convertedData as Assignment[],
                totalItems: totalItems,
                paginationCount: paginationCount,
              };
              resolve(Either.right(assignmentsResponse));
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

  public async readByQualification(
    name: QualificationName,
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, AssignmentsResponse>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = this.API_URL + `/qualification/${name.getValue()}`;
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
            response.json().then(async (data: AssignmentJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'Total-Count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'Pagination-Count'
              ) as string);

              const convertedData: Assignment[] = [];
              data.forEach(assignment => {
                convertedData.push(
                  AssignmentJsonResponse.toAssignment(assignment)
                );
              });

              const assignmentsResponse: AssignmentsResponse = {
                assignments: convertedData,
                totalItems: totalItems,
                paginationCount: paginationCount,
              };
              resolve(Either.right(assignmentsResponse));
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

  public async readById(
    id: KaiztenUUID
  ): Promise<Either<DataError, Assignment>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: AssignmentJsonResponse) => {
              resolve(Either.right(AssignmentJsonResponse.toAssignment(data)));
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

  public async readByEmployee(
    id: KaiztenUUID,
    filters?: string
  ): Promise<Either<DataError, Assignment[]>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = this.API_URL + `/employee/${id.getValue()}`;
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: AssignmentJsonResponse[]) => {
              const convertedData: Assignment[] = [];
              data.forEach(assignment => {
                convertedData.push(
                  AssignmentJsonResponse.toAssignment(assignment)
                );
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

  public async readByTask(
    id: KaiztenUUID,
    filters?: string
  ): Promise<Either<DataError, Assignment>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = this.API_URL + `/task/${id.getValue()}`;
    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: AssignmentJsonResponse) => {
              resolve(Either.right(AssignmentJsonResponse.toAssignment(data)));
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

  public async create(
    assignment: Assignment
  ): Promise<Either<DataError, Assignment>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

    const body: AssignmentJsonRequest =
      AssignmentJsonRequest.toRequest(assignment);
    return new Promise(resolve => {
      http
        .post(this.API_URL, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: AssignmentJsonResponse) => {
              resolve(Either.right(AssignmentJsonResponse.toAssignment(data)));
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

  public async createAssignments(
    assignments: Assignment[]
  ): Promise<Either<DataError, Assignment[]>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + '/bulk';
    const assignmentsJson: AssignmentJsonRequest[] = [];
    assignments.forEach(assignment => {
      assignmentsJson.push(AssignmentJsonRequest.toRequest(assignment));
    });

    console.log(assignmentsJson);

    return new Promise(resolve => {
      http
        .post(url, assignmentsJson, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: BulkAssignmentJsonResponse[]) => {
              console.log(data);
              const convertedData: Assignment[] = [];
              const notCreatedAssignments: BulkAssignmentJsonResponse[] = [];

              data.forEach(assignment => {
                if (assignment.status === 'CREATED') {
                  convertedData.push(
                    AssignmentJsonResponse.toAssignment(assignment.assignment!)
                  );
                } else {
                  notCreatedAssignments.push(assignment);
                }
              });

              console.log(convertedData);
              console.log(notCreatedAssignments);

              if (notCreatedAssignments.length > 0) {
                return resolve(
                  Either.left({
                    kind: 'ApiError',
                    status: 404,
                    error: 'Not Found',
                    path: url,
                    message: notCreatedAssignments
                      .map(assignment => assignment.details)
                      .join(', '),
                    timestamp: new Date().toISOString(),
                  })
                );
              }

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

  public async delete(id: KaiztenUUID): Promise<Either<DataError, Assignment>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

    const url = this.API_URL + `/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .delete(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: AssignmentJsonResponse) => {
              resolve(Either.right(AssignmentJsonResponse.toAssignment(data)));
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
    assignment: Assignment
  ): Promise<Either<DataError, Assignment>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + `/${id.getValue()}`;
    const body = AssignmentJsonRequest.toRequest(assignment);
    return new Promise(resolve => {
      http
        .put(url, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: AssignmentJsonResponse) => {
              resolve(Either.right(AssignmentJsonResponse.toAssignment(data)));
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

  public async bulkUpdate(
    assignments: Assignment[]
  ): Promise<Either<DataError, Assignment[]>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    const url = this.API_URL + '/bulk';
    const assignmentsJson: AssignmentJsonRequest[] = [];
    assignments.forEach(assignment => {
      assignmentsJson.push(AssignmentJsonRequest.toRequest(assignment));
    });
    return new Promise(resolve => {
      http
        .put(url, assignmentsJson, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: BulkAssignmentJsonResponse[]) => {
              const convertedData: Assignment[] = [];
              data.forEach(assignment => {
                convertedData.push(
                  AssignmentJsonResponse.toAssignment(assignment.assignment!)
                );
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

  public async readBulkAssignments(
    filters?: string
  ): Promise<Either<DataError, Assignment[]>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);
    let url = this.API_URL + '/bulk';

    if (filters != undefined) {
      url += `?${filters}`;
    }
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then(async (data: BulkAssignmentJsonResponse[]) => {
              const convertedData: Assignment[] = [];
              data.forEach(assignment => {
                convertedData.push(
                  AssignmentJsonResponse.toAssignment(assignment.assignment!)
                );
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

  public async readStatistics(
    filters?: string
  ): Promise<Either<DataError, AssignmentStatistics>> {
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
            response.json().then((data: AssignmentStatistics) => {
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
