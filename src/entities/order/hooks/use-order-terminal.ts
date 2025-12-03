import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToast } from '@heroui/toast';

import { orderApi } from '../api';
import { terminalApi } from '@entities/terminal/api';
import { useOrderTerminalRealtimeUpdates } from './use-order-terminal-realtime-updates';
import { OrderTypeEnum } from '../model';

export const useOrderTerminal = ({ onSuccess }: { onSuccess?: () => void }) => {
  const queryClient = useQueryClient();

  useOrderTerminalRealtimeUpdates();

  const mutation = useMutation({
    mutationKey: [orderApi.baseKey, 'terminal'],
    mutationFn: orderApi.terminal,
    onSuccess: (_, variavbles) => {
      queryClient.invalidateQueries({
        queryKey: [terminalApi.baseKey, 'list'],
      });

      const messages = {
        CREATED: {
          title: 'Заявка на подключение создана',
          description: 'Ожидайте подключения в центральном офисе',
        },
        DELETED: {
          title: 'Заявка на удаление создана',
          description: 'Ожидайте подтверждения в центральном офисе',
        },
      };

      const msg = messages[variavbles.typeOrder];

      addToast({
        title: msg.title,
        description: msg.description,
        color: 'success',
      });

      onSuccess?.();
    },

    onError: (error, variavbles) => {
      addToast({
        title: `Ошибка создания заявки на ${variavbles.typeOrder === OrderTypeEnum.CREATED ? 'подключение' : 'удаление'}`,
        description: error.message || 'Попробуйте позже',
        color: 'danger',
      });
    },
  });

  return {
    handleOrderTerminal: mutation.mutate,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
  };
};
