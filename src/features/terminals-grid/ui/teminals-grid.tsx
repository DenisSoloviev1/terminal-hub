import { FC } from 'react';
import { Skeleton } from '@heroui/react';

import { Terminal } from '@entities/terminal/model';
import { TerminalCard } from '@entities/terminal/ui';

interface TerminalsGridProps {
  isLoading: boolean;
  terminals: Terminal[];
  onDelete: (terminal: Terminal) => void;
  onVerificate: (terminal: Terminal) => void;
  onActiveChange: (terminal: Terminal) => void;
}

export const TerminalsGrid: FC<TerminalsGridProps> = ({
  isLoading,
  terminals,
  onDelete,
  onVerificate,
  onActiveChange,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Skeleton key={idx} className="w-full rounded-[14px]">
            <div className="w-full h-[250px] rounded-[14px] bg-default-300" />
          </Skeleton>
        ))}
      </div>
    );
  }

  if (!terminals || terminals.length === 0) {
    return (
      <div className="w-full col-span-full text-center py-8">
        <h3 className="font-semibold text-xl">Список терминалов пуст</h3>
        <p>По результатам поиска ничего не найдено</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {terminals.map((terminal) => (
        <TerminalCard
          key={terminal.terminalId}
          onDelete={() => onDelete(terminal)}
          onActiveChange={() => onActiveChange(terminal)}
          onVerificate={() => onVerificate(terminal)}
          {...terminal}
        />
      ))}
    </div>
  );
};
