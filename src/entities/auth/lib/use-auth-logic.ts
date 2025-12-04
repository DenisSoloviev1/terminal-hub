import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { appRouting } from '@app/config';

import { useAuthLogin, useAuthLogout } from '../hooks';
import { useShopInfo } from '@entities/shop/hooks';

import { getCookie } from '@shared/utils/cookie';

export const useAuthLogic = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isInitialized, setIsInitialized] = useState(false);

  const { handleLogin, isLoading: isLoginLoading } = useAuthLogin({
    onSuccess: () => navigate(appRouting.main.path, { replace: true }),
  });

  const { handleLogout } = useAuthLogout({
    onSuccess: () => navigate(appRouting.auth.path, { replace: true }),
  });

  const {
    shop,
    isLoading: isShopLoading,
    error: errorShopInfo,
  } = useShopInfo();

  useEffect(() => {
    if (!getCookie('pointId') && !isShopLoading && !isInitialized) {
      setIsInitialized(true);
    } else if (!isShopLoading && shop) {
      setIsInitialized(true);
      if (location.pathname === appRouting.auth.path) {
        navigate(appRouting.main.path, { replace: true });
      }
    } else if (errorShopInfo) {
      setIsInitialized(true);
    }
  }, [
    shop,
    isShopLoading,
    errorShopInfo,
    location.pathname,
    navigate,
    isInitialized,
  ]);

  return {
    shop: shop ?? null,
    handleLogin,
    handleLogout,
    isLoading: isShopLoading || isLoginLoading,
    isInitialized,
  };
};
