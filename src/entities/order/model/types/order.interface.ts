import { TerminalStatusEnum } from '@entities/terminal/model';
import { OrderTypeEnum } from './order-type';

export interface Order {
  name: string;
  note: string;
  version: string;
  mac: string;
  terminalId: string;
  status: TerminalStatusEnum;
  typeOrder: OrderTypeEnum;
}
