import { httpInstance } from '@shared/api/http';

import { OrderTerminalParams, OrderTerminalResponse } from '../model/types';

/** Класс для работы с заявками */
export class OrderApi {
  private static instance: OrderApi;
  readonly baseKey = 'order';

  static getInstance(): OrderApi {
    if (!OrderApi.instance) {
      OrderApi.instance = new OrderApi();
    }

    return OrderApi.instance;
  }

  /**
   * Создание заявки для терминала
   * @param {name: string; terminalId: string; version: string; mac: string;} terminal - Информация о терминале
   * @param {string} note - Заметка к запросу
   * @param {OrderTypeEnum} typeOrder - Тип заявки
   * @returns {OrderTerminalResponse} Информация по заявке
   */
  terminal = ({ terminal, note, typeOrder }: OrderTerminalParams) => {
    return httpInstance<OrderTerminalResponse>({
      method: 'POST',
      path: `${this.baseKey}/terminal`,
      body: { terminal, note, typeOrder },
    });
  };
}

export const orderApi = OrderApi.getInstance();
