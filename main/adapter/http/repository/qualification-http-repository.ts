import {
  Either,
  type DataError,
  http,
  type ApiError,
  KaiztenUUID,
} from '@kaizten/kaizten-typescript';
import { useAuth } from '../../react-native/context/AuthContext';
import {
  Qualification,
  QualificationJsonRequest,
  QualificationJsonResponse,
  QualificationRepository,
  QualificationsResponse,
} from '@kaizten/aidel_core-typescript';

export class QualificationHttpRepository implements QualificationRepository {
  private readonly API_URL = `${process.env.EXPO_PUBLIC_APP_API_URL}qualifications`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  constructor() {
    this.headers.append('Authorization', `Bearer ${this.keycloak?.token}`);
    this.headers.append('Content-Type', 'application/json');
  }

  public async readQualifications(
    page?: number,
    rowsPerPage?: number,
    filters?: string
  ): Promise<Either<DataError, QualificationsResponse>> {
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
            response.json().then((data: QualificationJsonResponse[]) => {
              const totalItems: number = +(response.headers.get(
                'Total-Count'
              ) as string);
              const paginationCount: number = +(response.headers.get(
                'Pagination-Count'
              ) as string);
              const convertedData: Qualification[] = [];
              data.forEach(qualification => {
                convertedData.push(
                  QualificationJsonResponse.toQualification(qualification)
                );
              });
              const qualificationsResponse: QualificationsResponse = {
                qualifications: convertedData,
                totalItems: totalItems,
                paginationCount: paginationCount,
              };
              resolve(Either.right(qualificationsResponse));
            });
          } else {
            response.json().then((data: ApiError) => {
              Either.left(data);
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
  ): Promise<Either<DataError, Qualification>> {
    const url = `${this.API_URL}/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: QualificationJsonResponse) => {
              resolve(
                Either.right(QualificationJsonResponse.toQualification(data))
              );
            });
          } else {
            response.json().then((data: ApiError) => {
              Either.left(data);
            });
          }
        })
        .catch(error => {
          resolve(Either.left({ kind: 'UnexpectedError', message: error }));
        });
    });
  }

  public async readByName(
    name: string
  ): Promise<Either<DataError, Qualification>> {
    const url = `${this.API_URL}/name/${encodeURIComponent(name)}`;
    return new Promise(resolve => {
      http
        .get(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: QualificationJsonResponse) => {
              resolve(
                Either.right(QualificationJsonResponse.toQualification(data))
              );
            });
          } else {
            response.json().then((data: ApiError) => {
              Either.left(data);
            });
          }
        })
        .catch(error => {
          resolve(Either.left({ kind: 'UnexpectedError', message: error }));
        });
    });
  }

  public async create(
    qualification: Qualification
  ): Promise<Either<DataError, Qualification>> {
    const body = QualificationJsonRequest.toRequest(qualification);

    return new Promise(resolve => {
      http
        .post(this.API_URL, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: QualificationJsonResponse) => {
              resolve(
                Either.right(QualificationJsonResponse.toQualification(data))
              );
            });
          } else {
            response.json().then((data: ApiError) => {
              Either.left(data);
            });
          }
        })
        .catch(error => {
          resolve(Either.left({ kind: 'UnexpectedError', message: error }));
        });
    });
  }

  public async delete(
    id: KaiztenUUID
  ): Promise<Either<DataError, Qualification>> {
    const url = `${this.API_URL}/${id.getValue()}`;
    return new Promise(resolve => {
      http
        .delete(url, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: QualificationJsonResponse) => {
              resolve(
                Either.right(QualificationJsonResponse.toQualification(data))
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

  public async update(
    id: KaiztenUUID,
    qualification: Qualification
  ): Promise<Either<DataError, Qualification>> {
    const url = `${this.API_URL}/${id.getValue()}`;
    const body = QualificationJsonRequest.toRequest(qualification);
    console.log(body);
    return new Promise(resolve => {
      http
        .put(url, body, this.headers)
        .then(response => {
          if (response.ok) {
            response.json().then((data: QualificationJsonResponse) => {
              resolve(
                Either.right(QualificationJsonResponse.toQualification(data))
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
}
