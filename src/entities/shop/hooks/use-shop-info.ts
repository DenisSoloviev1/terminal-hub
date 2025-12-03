import { useQuery } from '@tanstack/react-query';

import { shopApi } from '../api';
import { getCookie } from '@shared/utils/cookie';

export const useShopInfo = () => {
  const {
    data: shop,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [shopApi.baseKey, 'info', getCookie('shopId')],
    queryFn: ({ signal }) => shopApi.info({ signal }),
    enabled: !!getCookie('shopId'),
  });

  return {
    shop,
    isLoading,
    error,
    refetch,
  };
};
