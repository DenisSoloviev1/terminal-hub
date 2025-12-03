import { useQuery } from '@tanstack/react-query';

import { terminalApi } from '../api';
import { TerminalListParams } from '../model/types';
import { useTerminalRealtimeUpdates } from './use-terminal-realtime-updates';

type TerminalListOptions = Omit<TerminalListParams, 'signal'>;

export const useTerminalsList = ({
  search,
  status,
  isActive,
}: TerminalListOptions) => {
  useTerminalRealtimeUpdates();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: [terminalApi.baseKey, 'list', { search, status, isActive }],
    queryFn: async ({ signal }) => {
      const response = await terminalApi.list({
        ...(search && { search }),
        ...(status && { status }),
        ...(isActive !== undefined && { isActive }),
        signal,
      });
      return response;
    },
  });

  return { terminals: data?.terminals ?? [], isLoading, error, refetch };
};
