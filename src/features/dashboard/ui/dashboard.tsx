import { FC } from 'react';
import { Skeleton } from '@heroui/react';

import { createDashboard } from '@entities/terminal/config';
import { Dashboard as IDashboard } from '@entities/terminal/model';
import { DashboardCard } from '@entities/terminal/ui';

interface DashboardProps {
  isLoading: boolean;
  dashboard: IDashboard;
}

export const Dashboard: FC<DashboardProps> = ({ isLoading, dashboard }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Skeleton key={idx} className="w-full rounded-[14px]">
            <div className="w-full h-[131px] rounded-[14px] bg-default-300" />
          </Skeleton>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {createDashboard(dashboard).map((item, idx) => (
        <DashboardCard key={idx} {...item} />
      ))}
    </div>
  );
};
