import { TerminalStatusEnum } from './terminal-status';

export interface Terminal {
  terminalId: string;
  version: string;
  mac: string;
  name: string;
  lastSeen: number;
  isActive: boolean;
  startedAt: number;
  hasError: boolean;
  status: TerminalStatusEnum;
}
