import { AuthLoginRequest } from '@/main/domain/interface/auth-login-request';
import { AuthLoginResponse } from '@/main/domain/interface/auth-login-response';
import { ApiError, Either } from '@kaizten/kaizten-typescript';

export interface LogInUserUseCase {
  login(
    authLoginRequest: AuthLoginRequest
  ): Promise<Either<ApiError, AuthLoginResponse>>;
}
