import { Terminal } from './terminal.interface';
import { TerminalStatusEnum } from './terminal-status';

export interface TerminalListParams {
  search?: string;
  status?: TerminalStatusEnum;
  isActive?: boolean;
  signal?: AbortSignal;
}

export interface TerminalListResponse {
  terminals: Terminal[];
}

export interface TerminalRealtimeResponse {
  message: string;
  info: Terminal;
}
