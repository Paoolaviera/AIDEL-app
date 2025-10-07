import {
  Either,
  type DataError,
  http,
  type ApiError,
  KaiztenUUID,
  ScenarioName,
} from '@kaizten/kaizten-typescript';
import { useAuth } from '../../react-native/context/AuthContext';
import { GenerateInstanceRepository } from '@kaizten/aidel_core-typescript';

export class GenerateInstanceHttpRepository
  implements GenerateInstanceRepository
{
  private readonly API_URL = `${process.env.EXPO_PUBLIC_APP_API_URL}`;
  private headers: Headers = new Headers();
  private keycloak = useAuth();

  constructor() {
    this.headers.append('Authorization', `Bearer ${this.keycloak?.token}`);
    this.headers.append('Content-Type', 'application/json');
  }

  public async generateInstance(
    scenarioName: ScenarioName,
    startDate?: Date,
    endDate?: Date,
    employees?: KaiztenUUID[],
    tasks?: KaiztenUUID[],
    parameters?: object
  ): Promise<Either<DataError, any>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

    const url = this.API_URL + scenarioName.getValue().toLowerCase();

    const body: {
      startDate?: string;
      endDate?: string;
      employeeIds?: string[];
      taskIds?: string[];
      parameters?: object;
    } = {};

    if (startDate != undefined) {
      body['startDate'] = startDate.toISOString();
    }
    if (endDate != undefined) {
      body['endDate'] = endDate.toISOString();
    }
    if (employees != undefined && employees.length > 0) {
      body['employeeIds'] = employees.map(employee => employee.getValue());
    }
    if (tasks != undefined && tasks.length > 0) {
      body['taskIds'] = tasks.map(task => task.getValue());
    }
    if (parameters != undefined) {
      body['parameters'] = parameters;
    }

    return new Promise(resolve => {
      http.post(url, body, this.headers).then(response => {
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
      });
    });
  }

  public async validateInstance(
    scenarioName: ScenarioName,
    startDate?: Date,
    endDate?: Date,
    employees?: KaiztenUUID[],
    tasks?: KaiztenUUID[],
    parameters?: object
  ): Promise<Either<DataError, undefined>> {
    this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

    const url =
      this.API_URL + scenarioName.getValue().toLowerCase() + '/validate';

    const body: {
      startDate?: string;
      endDate?: string;
      employeeIds?: string[];
      taskIds?: string[];
      parameters?: object;
    } = {};

    if (startDate != undefined) {
      body['startDate'] = startDate.toISOString();
    }
    if (endDate != undefined) {
      body['endDate'] = endDate.toISOString();
    }
    if (employees != undefined && employees.length > 0) {
      body['employeeIds'] = employees.map(employee => employee.getValue());
    }
    if (tasks != undefined && tasks.length > 0) {
      body['taskIds'] = tasks.map(task => task.getValue());
    }
    if (parameters != undefined) {
      body['parameters'] = parameters;
    }

    return new Promise(resolve => {
      http.post(url, body, this.headers).then(response => {
        if (response.ok) {
          resolve(Either.right(undefined));
        } else {
          response.json().then((data: ApiError) => {
            data.kind = 'ApiError';
            resolve(Either.left(data));
          });
        }
      });
    });
  }

  // public async generateInstaceEmployeeSchedulingProblem(
  //   startDate?: Date,
  //   endDate?: Date,
  //   employees?: KaiztenUUID[],
  //   tasks?: KaiztenUUID[],
  //   parameters?: object
  // ): Promise<Either<DataError, EmployeeSchedulingProblem>> {
  //   this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

  //   const url = this.API_URL + 'esp';

  //   const parser: EmployeeSchedulingProblemJsonFileSupplierService =
  //     new EmployeeSchedulingProblemJsonFileSupplierService();

  //   const body: {
  //     startDate?: string;
  //     endDate?: string;
  //     employeeIds?: string[];
  //     taskIds?: string[];
  //     parameters?: object;
  //   } = {};

  //   if (startDate != undefined) {
  //     body['startDate'] = startDate.toISOString();
  //   }
  //   if (endDate != undefined) {
  //     body['endDate'] = endDate.toISOString();
  //   }
  //   if (employees != undefined && employees.length > 0) {
  //     body['employeeIds'] = employees.map(employee => employee.getValue());
  //   }
  //   if (tasks != undefined && tasks.length > 0) {
  //     body['taskIds'] = tasks.map(task => task.getValue());
  //   }
  //   if (parameters != undefined) {
  //     body['parameters'] = parameters;
  //   }

  //   return new Promise(resolve => {
  //     http.post(url, body, this.headers).then(response => {
  //       if (response.ok) {
  //         response.json().then((data: EmployeeSchedulingProblemJson) => {
  //           resolve(parser.parse(data));
  //         });
  //       } else {
  //         response.json().then((data: ApiError) => {
  //           data.kind = 'ApiError';
  //           resolve(Either.left(data));
  //         });
  //       }
  //     });
  //   });
  // }

  // public async validateInstanceEmployeeSchedulingProblem(
  //   startDate?: Date,
  //   endDate?: Date,
  //   employees?: KaiztenUUID[],
  //   tasks?: KaiztenUUID[],
  //   parameters?: object
  // ): Promise<Either<DataError, undefined>> {
  //   this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

  //   const url = this.API_URL + 'esp/validate';

  //   const body: {
  //     startDate?: string;
  //     endDate?: string;
  //     employeeIds?: string[];
  //     taskIds?: string[];
  //     parameters?: object;
  //   } = {};

  //   if (startDate != undefined) {
  //     body['startDate'] = startDate.toISOString();
  //   }
  //   if (endDate != undefined) {
  //     body['endDate'] = endDate.toISOString();
  //   }
  //   if (employees != undefined && employees.length > 0) {
  //     body['employeeIds'] = employees.map(employee => employee.getValue());
  //   }
  //   if (tasks != undefined && tasks.length > 0) {
  //     body['taskIds'] = tasks.map(task => task.getValue());
  //   }
  //   if (parameters != undefined) {
  //     body['parameters'] = parameters;
  //   }

  //   return new Promise(resolve => {
  //     http.post(url, body, this.headers).then(response => {
  //       if (response.ok) {
  //         resolve(Either.right(undefined));
  //       } else {
  //         response.json().then((data: ApiError) => {
  //           data.kind = 'ApiError';
  //           resolve(Either.left(data));
  //         });
  //       }
  //     });
  //   });
  // }

  // public async generateInstanceEmployeeRoutingProblem(
  //   employees: KaiztenUUID[],
  //   vehicles: KaiztenUUID[],
  //   pickupPoints: KaiztenUUID[]
  // ): Promise<Either<DataError, ERPInstance>> {
  //   this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

  //   const url = this.API_URL + 'erp';

  //   const body: {
  //     employeeIds: string[];
  //     vehicleIds: string[];
  //     pointIds: string[];
  //   } = {
  //     employeeIds: employees.map(employee => employee.getValue()),
  //     vehicleIds: vehicles.map(vehicle => vehicle.getValue()),
  //     pointIds: pickupPoints.map(pickupPoint => pickupPoint.getValue()),
  //   };

  //   return new Promise(resolve => {
  //     http.post(url, body, this.headers).then(response => {
  //       if (response.ok) {
  //         response.json().then((data: any) => {
  //           resolve(
  //             Either.right(
  //               EmployeeRoutingProblemJsonResponse.toEmployeeRoutingProblemInstace(
  //                 data.instance
  //               )
  //             )
  //           );
  //         });
  //       } else {
  //         response.json().then((data: ApiError) => {
  //           data.kind = 'ApiError';
  //           resolve(Either.left(data));
  //         });
  //       }
  //     });
  //   });
  // }

  // public async validateInstanceEmployeeRoutingProblem(
  //   employees?: KaiztenUUID[],
  //   vehicles?: KaiztenUUID[],
  //   pickupPoints?: KaiztenUUID[]
  // ): Promise<Either<DataError, undefined>> {
  //   this.headers.set('Authorization', `Bearer ${this.keycloak?.token}`);

  //   const url = this.API_URL + 'erp/validate';

  //   const body: {
  //     employeeIds?: string[];
  //     vehicleIds?: string[];
  //     pointIds?: string[];
  //   } = {};

  //   if (employees != undefined && employees.length > 0) {
  //     body['employeeIds'] = employees.map(employee => employee.getValue());
  //   }
  //   if (vehicles != undefined && vehicles.length > 0) {
  //     body['vehicleIds'] = vehicles.map(vehicle => vehicle.getValue());
  //   }
  //   if (pickupPoints != undefined && pickupPoints.length > 0) {
  //     body['pointIds'] = pickupPoints.map(pickupPoint =>
  //       pickupPoint.getValue()
  //     );
  //   }

  //   return new Promise(resolve => {
  //     http.post(url, body, this.headers).then(response => {
  //       if (response.ok) {
  //         resolve(Either.right(undefined));
  //       } else {
  //         response.json().then((data: ApiError) => {
  //           data.kind = 'ApiError';
  //           resolve(Either.left(data));
  //         });
  //       }
  //     });
  //   });
  // }
}
