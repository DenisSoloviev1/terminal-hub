import { FC, ReactNode } from 'react';

import { QueryProvider } from './query';
import { HeroUIProvider } from './hero-ui';
import { ToastProvider } from '@heroui/toast';
import { AuthProvider } from './auth';

interface ProvidersProps {
  children: ReactNode;
}

export const Providers: FC<ProvidersProps> = ({ children }) => {
  return (
    <QueryProvider>
      <HeroUIProvider>
        <ToastProvider />
        <AuthProvider>{children}</AuthProvider>
      </HeroUIProvider>
    </QueryProvider>
  );
};
