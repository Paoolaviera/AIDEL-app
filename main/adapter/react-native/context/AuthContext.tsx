import React, { createContext, useContext, useEffect, useState } from 'react';
import { tokenStorage } from '@/main/adapter/react-native/storage/tokenStorage';
import { LogInUserService } from '@/main/application/service/login-user-service';
import { UserRepository } from '@/main/application/repository/user-repository';
import { UserHttpRepository } from '../../http/repository/user-http-repository';
import { decodeToken } from '@/utils/auth';

interface AuthContextProps {
  token: string | null;
  refreshToken: string | null;
  roles: string[] | null;
  username: string | null;
  organization: string | null;
  login: (username: string, password: string) => Promise<void>;
  refresh: () => Promise<string | null>;
  logout: () => void;
  isManager: () => boolean;
  isEmployee: () => boolean;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [roles, setRoles] = useState<string[] | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [organization, setOrganization] = useState<string | null>(null);

  const authService = new LogInUserService(new UserHttpRepository());

  const login = async (username: string, password: string) => {
    const result = await authService.login({ username, password });

    result.fold(
      error => {
        throw new Error(error.message);
      },
      async data => {
        await tokenStorage.save(data.accessToken, data.refreshToken);
        const decoded = decodeToken(data.accessToken);
        setToken(data.accessToken);
        setRefreshToken(data.refreshToken);
        setUsername(decoded.preferred_username);
        setRoles(decoded.realm_access?.roles || []);
        setOrganization(decoded.organization || null);
      }
    );
  };

  const refresh = async (): Promise<string | null> => {
    const currentRefreshToken =
      refreshToken || (await tokenStorage.getRefresh());
    if (!currentRefreshToken) {
      void logout();
      return null;
    }

    try {
      // const data = await authService.refreshToken(currentRefreshToken);
      // await tokenStorage.save(data.accessToken, data.refreshToken);
      // setToken(data.accessToken);
      // setRefreshToken(data.refreshToken);
      // return data.accessToken;
      return null;
    } catch (e) {
      void logout();
      return null;
    }
  };

  const logout = async () => {
    await tokenStorage.clear();
    setToken(null);
    setRefreshToken(null);
    setRoles(null);
    setUsername(null);
    setOrganization(null);
  };

  const isManager = (): boolean => {
    return roles?.includes('admin') || false;
  };

  const isEmployee = (): boolean => {
    return roles?.includes('user') || false;
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        refreshToken,
        roles,
        username,
        login,
        refresh,
        logout,
        organization,
        isManager,
        isEmployee,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
