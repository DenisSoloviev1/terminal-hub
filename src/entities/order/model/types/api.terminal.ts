import { OrderStatusEnum } from './order-status';
import { OrderTypeEnum } from './order-type';
import { Order } from './order.interface';

export type OrderTerminalParams = {
  terminal: {
    name: string;
    terminalId: string;
    version: string;
    mac: string;
  };
  note: string;
  typeOrder: OrderTypeEnum;
};

export type OrderTerminalResponse = {
  order: Order;
};

export interface OrderTerminalRealtimeResponse {
  message: string;
  info: {
    order: {
      note: string;
      version: string;
      mac: string;
      status: OrderStatusEnum;
      typeOrder: OrderTypeEnum;
    };
  };
}
