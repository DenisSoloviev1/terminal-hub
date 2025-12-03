import {
  ClockIcon,
  WarningIcon,
  SwitchIcon,
  TerminalIcon,
} from '@shared/ui/icons';
import { ReactNode } from 'react';
import { Dashboard } from '../model/types';

export interface DashboardCard {
  title: string;
  indicator: number;
  icon: ReactNode;
  type: 'normal' | 'success' | 'warning' | 'danger';
}

export const dashboardConfig: Record<
  string,
  Omit<DashboardCard, 'indicator'>
> = {
  total: {
    title: 'Всего терминалов',
    icon: <TerminalIcon size={16} />,
    type: 'normal',
  },
  online: {
    title: 'Онлайн',
    icon: <SwitchIcon size={16} />,
    type: 'success',
  },
  offline: {
    title: 'Офлайн',
    icon: <SwitchIcon size={16} />,
    type: 'normal',
  },
  pending: {
    title: 'В ожидании',
    icon: <ClockIcon size={16} />,
    type: 'warning',
  },
  errors: {
    title: 'Ошибки',
    icon: <WarningIcon size={16} />,
    type: 'danger',
  },
};

export const createDashboard = (dashboard: Dashboard): DashboardCard[] => {
  return Object.entries(dashboardConfig).map(([key, config]) => ({
    ...config,
    indicator: dashboard[key as keyof Dashboard],
  }));
};
