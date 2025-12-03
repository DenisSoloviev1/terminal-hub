import React, { ReactNode } from 'react';
import { Navigate } from 'react-router';

import { appRouting } from '../config';

import { useAuthContext } from '@entities/auth/lib';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { shop } = useAuthContext();

  return shop ? <>{children}</> : <Navigate to={appRouting.auth.path} />;
};

export default ProtectedRoute;
