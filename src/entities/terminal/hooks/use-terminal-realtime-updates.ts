import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { addToast } from '@heroui/toast';

import { TerminalListResponse, TerminalRealtimeResponse } from '../model/types';
import { terminalApi } from '../api';

import { socketInstance } from '@shared/api/socket';

export const useTerminalRealtimeUpdates = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribe = socketInstance.subscribe<TerminalRealtimeResponse>(
      'terminal:info',
      (data) => {
        const updatedTerminal = data.info;

        queryClient.setQueriesData<TerminalListResponse>(
          { queryKey: [terminalApi.baseKey, 'list'] },
          (old) => {
            if (!old?.terminals || !Array.isArray(old.terminals)) {
              return old;
            }

            const exists = old.terminals.some(
              (terminal) => terminal.mac === updatedTerminal.mac,
            );

            if (exists) {
              return {
                terminals: old.terminals.map((terminal) =>
                  terminal.mac === updatedTerminal.mac
                    ? updatedTerminal
                    : terminal,
                ),
              };
            }

            return { terminals: [...old.terminals, updatedTerminal] };
          },
        );

        queryClient.invalidateQueries({
          queryKey: [terminalApi.baseKey, 'dashboard'],
        });

        addToast({
          title: data.message,
          color: 'primary',
        });
      },
    );

    return () => {
      unsubscribe();
    };
  }, []);
};
