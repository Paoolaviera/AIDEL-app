import { AuthLoginRequest } from '@/main/domain/interface/auth-login-request';
import { AuthLoginResponse } from '@/main/domain/interface/auth-login-response';
import { UserRepository } from '../repository/user-repository';
import { LogInUserUseCase } from '../use-case/login-user-use-case';
import { ApiError, Either } from '@kaizten/kaizten-typescript';

export class LogInUserService implements LogInUserUseCase {
  constructor(private repository: UserRepository) {}

  async login(
    authLoginRequest: AuthLoginRequest
  ): Promise<Either<ApiError, AuthLoginResponse>> {
    return await this.repository.login(authLoginRequest);
  }
}
