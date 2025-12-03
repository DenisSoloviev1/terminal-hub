import { TerminalStatusEnum } from '../model';

export const statusesConfig: Record<TerminalStatusEnum, string> = {
  [TerminalStatusEnum.CREATED]: 'Создан',
  [TerminalStatusEnum.APPROVED]: 'Подтвержден',
  [TerminalStatusEnum.DECLINED]: 'Отклонен',
  [TerminalStatusEnum.PENDING_VERIFICATION]: 'В ожидании верификации',
  [TerminalStatusEnum.PENDING_DELETED]: 'В ожидании удаления',
};
