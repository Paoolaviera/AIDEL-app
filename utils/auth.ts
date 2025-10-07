import { jwtDecode } from 'jwt-decode';

export type KeycloakToken = {
  realm_access?: { roles: string[] };
  resource_access?: Record<string, { roles: string[] }>;
  groups?: string[];
  preferred_username: string;
  exp: number;
  organization: string | null;
};

export const decodeToken = (token: string): KeycloakToken => {
  return jwtDecode<KeycloakToken>(token);
};
