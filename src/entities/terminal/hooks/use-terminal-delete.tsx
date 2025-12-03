import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToast } from '@heroui/toast';

import { terminalApi } from '../api';
import { Terminal, TerminalListResponse } from '../model';

export const useTerminalDelete = ({
  onSuccess,
}: {
  onSuccess?: VoidFunction;
}) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: [terminalApi.baseKey, 'delete'],
    mutationFn: terminalApi.delete,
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
            terminals: old.terminals.filter(
              (terminal) => terminal.mac !== variables.mac,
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
      addToast({
        title: 'Терминал удален',
        color: 'success',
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
        title: 'Ошибка удаления терминала',
        description: error.message ?? 'Не удалось удалить терминал',
        color: 'danger',
      });
    },
  });

  return {
    handleTerminalDelete: mutation.mutate,
    isLoading: mutation.isPending,
  };
};
