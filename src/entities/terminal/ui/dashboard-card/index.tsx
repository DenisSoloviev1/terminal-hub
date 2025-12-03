import { FC } from 'react';
import { DashboardCard as IDashboardCard } from '../../config';

export const DashboardCard: FC<IDashboardCard> = ({
  title,
  indicator,
  icon,
  type,
}) => {
  // Классы для иконок по типам
  const iconClasses = {
    normal: 'text-gray-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    danger: 'text-red-600',
  };

  // Классы для текста индикатора по типам
  const indicatorClasses = {
    normal: 'text-gray-900',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    danger: 'text-red-600',
  };

  return (
    <div className="w-full flex flex-col gap-6 p-4 xs:p-6 border border-gray-200 rounded-xl bg-white">
      <div className="w-full flex justify-between items-center text-sm">
        <h4 className="text-gray-900">{title}</h4>
        <div className={iconClasses[type]}>{icon}</div>
      </div>

      <span className={`text-2xl font-bold ${indicatorClasses[type]}`}>
        {indicator}
      </span>
    </div>
  );
};
