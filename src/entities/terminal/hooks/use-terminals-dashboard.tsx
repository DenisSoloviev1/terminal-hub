import { useQuery } from '@tanstack/react-query';

import { terminalApi } from '../api';

export const useTerminalsDashboard = () => {
  const {
    data: dashboard,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [terminalApi.baseKey, 'dashboard'],
    queryFn: async ({ signal }) => {
      const response = await terminalApi.dashboard({
        signal,
      });
      return response;
    },
  });

  return {
    dashboard: dashboard ?? {
      total: 0,
      online: 0,
      offline: 0,
      pending: 0,
      errors: 0,
    },
    isLoading,
    error,
    refetch,
  };
};
