import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToast } from '@heroui/toast';

import { terminalApi } from '../api';
import { Terminal, TerminalListResponse } from '../model';

export const useTerminalActive = ({
  onSuccess,
}: {
  onSuccess?: VoidFunction;
}) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: [terminalApi.baseKey, 'active'],
    mutationFn: terminalApi.active,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({
        queryKey: [terminalApi.baseKey, 'list'],
      });
      await queryClient.cancelQueries({
        queryKey: [terminalApi.baseKey, 'dashboard'],
      });

      const previousCache = queryClient.getQueriesData<{
        terminals: Terminal[];
      }>({
        queryKey: [terminalApi.baseKey, 'list'],
      });

      queryClient.setQueriesData<TerminalListResponse>(
        { queryKey: [terminalApi.baseKey, 'list'] },
        (old) => {
          if (!old?.terminals || !Array.isArray(old.terminals)) {
            return old;
          }

          return {
            terminals: old.terminals.map((terminal) =>
              terminal.mac === variables.mac
                ? { ...terminal, isActive: !terminal.isActive }
                : terminal,
            ),
          };
        },
      );

      return { previousCache };
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [terminalApi.baseKey, 'dashboard'],
      });
      onSuccess?.();
    },
    onError: (error, _, context) => {
      if (context?.previousCache) {
        context.previousCache.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }

      addToast({
        title: 'Ошибка смены активности терминала',
        description: error.message ?? 'Не удалось сменить активность терминала',
        color: 'danger',
      });
    },
  });

  return {
    handleActiveChange: mutation.mutate,
    isLoading: mutation.isPending,
  };
};
