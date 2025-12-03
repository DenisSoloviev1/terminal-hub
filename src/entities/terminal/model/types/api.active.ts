import { Terminal } from './terminal.interface';

export type TerminalActiveParams = {
  mac: string;
  isActive: boolean;
};

export type TerminalActiveResponse = Terminal;
