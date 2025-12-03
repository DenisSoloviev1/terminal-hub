import { httpInstance } from '@shared/api/http';

import {
  TerminalListParams,
  TerminalListResponse,
  TerminalDeleteParams,
  TeraminalDeleteResponse,
  TerminalDashboardParams,
  TerminalDashboardResponse,
  TerminalActiveParams,
  TerminalActiveResponse,
} from '../model/types';

/** Класс работы с терминалами */
class TerminalApi {
  private static instance: TerminalApi;
  readonly baseKey = 'terminals';

  static getInstance(): TerminalApi {
    if (!TerminalApi.instance) {
      TerminalApi.instance = new TerminalApi();
    }
    return TerminalApi.instance;
  }

  /**
   * Список терминалов из буфера
   * @param {string} search - Строка поиска терминала (mac или название)
   * @param {TerminalStatusEnum} status - Статус верификации терминала
   * @param {boolean} isActive - Состояние активности терминала
   * @param {AbortSignal} signal - Опциональный сигнал отмены запроса
   * @returns {TerminalListResponse} Список термниналов
   */
  list = ({ search, status, isActive, signal }: TerminalListParams) => {
    const searchParams = new URLSearchParams();

    if (search) {
      searchParams.append('search', search);
    }

    if (status) {
      searchParams.append('status', status);
    }

    if (isActive !== undefined) {
      searchParams.append('isActive', String(isActive));
    }

    return httpInstance<TerminalListResponse>({
      path: `${this.baseKey}?${searchParams}`,
      signal,
    });
  };

  /**
   * Статистика
   * @param {AbortSignal} signal - Опциональный сигнал отмены запроса
   * @returns {TerminalDashboardResponse} Статистика по терминалам
   */
  dashboard = ({ signal }: TerminalDashboardParams) => {
    return httpInstance<TerminalDashboardResponse>({
      path: `${this.baseKey}/dashboard`,
      signal,
    });
  };

  /**
   * Удаление терминала
   * @param {string} mac - MAC-адрес терминала
   * @returns {TeraminalDeleteResponse} Статус успешного удаления
   */
  delete = ({ mac }: TerminalDeleteParams) => {
    return httpInstance<TeraminalDeleteResponse>({
      path: `${this.baseKey}/${mac}`,
      method: 'DELETE',
    });
  };

  /**
   * Изменение активности терминала
   * @param {string} mac - MAC-адрес терминала
   * @param {boolean} isActive - Новое состояние активности терминала
   * @returns {TerminalActiveResponse} Обновленная информация о терминале
   */
  active = ({ mac, isActive }: TerminalActiveParams) => {
    return httpInstance<TerminalActiveResponse>({
      path: `${this.baseKey}/${mac}/active`,
      method: 'PATCH',
      body: { isActive },
    });
  };
}

export const terminalApi = TerminalApi.getInstance();
