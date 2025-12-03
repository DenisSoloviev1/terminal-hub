import { createContext, useContext } from 'react';

import type { Shop } from '@entities/shop/model';
import type { AuthLoginParams } from '../model';

export interface AuthContextType {
  shop: Shop | null;
  handleLogin: ({ login, password }: AuthLoginParams) => void;
  handleLogout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }

  return context;
};
