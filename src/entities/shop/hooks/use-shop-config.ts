import { useQuery } from '@tanstack/react-query';

import { shopApi } from '../api';
import { getCookie } from '@shared/utils/cookie';

export const useShopConfig = () => {
  const {
    data: shopConfig,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [shopApi.baseKey, 'config'],
    queryFn: ({ signal }) => shopApi.config({ signal }),
    enabled: !!getCookie('shopId'),
  });

  return {
    shopConfig,
    isLoading,
    error,
    refetch,
  };
};
