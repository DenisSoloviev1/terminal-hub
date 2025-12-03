import { httpInstance } from '@shared/api/http';

import {
  ShopConfigParams,
  ShopConfigResponse,
  ShopInfoParams,
  ShopInfoResponse,
} from '../model/types';

/** Класс для работы с точкой (ППС) */
export class ShopApi {
  private static instance: ShopApi;
  readonly baseKey = 'shop';

  static getInstance(): ShopApi {
    if (!ShopApi.instance) {
      ShopApi.instance = new ShopApi();
    }

    return ShopApi.instance;
  }

  /**
   * Получение конфигурации ппс
   * @param {AbortSignal} signal - Опциональный сигнал отмены запроса
   * @returns {ShopConfigResponse} Конфигурационные данные ппс
   */
  config = ({ signal }: ShopConfigParams) => {
    return httpInstance<ShopConfigResponse>({
      path: `${this.baseKey}/config`,
      signal,
    });
  };

  /**
   * Получение информации о ппс
   * @param {AbortSignal} signal - Опциональный сигнал отмены запроса
   * @returns {ShopInfoResponse} Информация о ппс
   */
  info = ({ signal }: ShopInfoParams) => {
    return httpInstance<ShopInfoResponse>({
      path: `${this.baseKey}/info`,
      signal,
    });
  };
}

export const shopApi = ShopApi.getInstance();
