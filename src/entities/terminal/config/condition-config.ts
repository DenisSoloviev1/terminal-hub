import { ClockLoadingIcon, IconSvgProps, WarningIcon } from '@shared/ui/icons';
import { TerminalStatusEnum } from '../model';
import { FC } from 'react';

export const conditionConfig: Partial<
  Record<
    TerminalStatusEnum,
    {
      color: 'warning' | 'danger';
      icon: FC<IconSvgProps>;
      text: string;
    }
  >
> = {
  [TerminalStatusEnum.CREATED]: {
    color: 'warning' as const,
    icon: WarningIcon,
    text: 'Требуется верификация',
  },
  [TerminalStatusEnum.DECLINED]: {
    color: 'danger' as const,
    icon: WarningIcon,
    text: 'Заявка на подключение отклонена',
  },
  [TerminalStatusEnum.PENDING_VERIFICATION]: {
    color: 'warning' as const,
    icon: ClockLoadingIcon,
    text: 'Заявка обрабатывается',
  },
  [TerminalStatusEnum.PENDING_DELETED]: {
    color: 'warning' as const,
    icon: ClockLoadingIcon,
    text: 'Заявка обрабатывается',
  },
};
