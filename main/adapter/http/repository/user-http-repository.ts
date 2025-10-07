import { UserRepository } from '@/main/application/repository/user-repository';
import { ApiError, Either } from '@kaizten/kaizten-typescript';
import { AuthLoginResponse } from '../dto/auth-login-response';
import { AuthLoginRequest } from '../dto/auth-login-request';

export class UserHttpRepository implements UserRepository {
  public async login(
    authLoginRequest: AuthLoginRequest
  ): Promise<Either<ApiError, AuthLoginResponse>> {
    const url = `${process.env.EXPO_PUBLIC_KEYCLOAK_URL}/realms/${process.env.EXPO_PUBLIC_KEYCLOAK_REALM}/protocol/openid-connect/token`;
    const body = new URLSearchParams();
    body.append('grant_type', 'password');
    body.append('client_id', process.env.EXPO_PUBLIC_KEYCLOAK_CLIENT_ID);
    body.append('username', authLoginRequest.username);
    body.append('password', authLoginRequest.password);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });
    if (response.ok) {
      const data = await response.json();
      console.log('Login response data:', data);
      const authResponse: AuthLoginResponse = {
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
      };
      return Either.right(authResponse);
    } else {
      const error = await response.json();
      return Either.left(error);
    }
  }
}
