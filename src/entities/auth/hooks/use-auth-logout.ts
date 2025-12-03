import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addToast } from '@heroui/toast';

import { authApi } from '../api';
import { setCookie } from '@shared/utils/cookie';
import { shopApi } from '@/entities/shop/api';

export const useAuthLogout = ({ onSuccess }: { onSuccess?: VoidFunction }) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: [authApi.baseKey, 'logout'],
    mutationFn: authApi.logout,
    onSuccess: () => {
      setCookie('shopId', '', -1);
      queryClient.invalidateQueries({ queryKey: [authApi.baseKey] });
      queryClient.invalidateQueries({ queryKey: [shopApi.baseKey] });
      onSuccess?.();
    },
    onError: (error) => {
      addToast({
        title: 'Не удалось выйти из аккаунта',
        description: error.message,
        color: 'danger',
      });
    },
  });

  return {
    handleLogout: mutation.mutate,
    isLoading: mutation.isPending,
  };
};
