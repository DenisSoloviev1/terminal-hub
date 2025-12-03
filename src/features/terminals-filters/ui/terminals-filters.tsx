import { FC } from 'react';
import { Input, Select, SelectItem } from '@heroui/react';

import { statusesConfig } from '@entities/terminal/config';
import { TerminalStatusEnum } from '@entities/terminal/model';

import { SearchIcon } from '@shared/ui/icons';

interface TerminalsFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  status: TerminalStatusEnum | undefined;
  setStatus: (value: TerminalStatusEnum | undefined) => void;
  isActive: boolean | undefined;
  setIsActive: (value: boolean | undefined) => void;
}

export const TerminalsFilters: FC<TerminalsFiltersProps> = ({
  search,
  setSearch,
  status,
  setStatus,
  isActive,
  setIsActive,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4">
      <Input
        radius="sm"
        variant="bordered"
        placeholder="Поиск по названию или MAC-адресу"
        startContent={<SearchIcon size={16} />}
        maxLength={30}
        value={search}
        onValueChange={setSearch}
      />

      <div className="flex gap-4 flex-col xs:flex-row">
        <Select
          label="Статус"
          radius="sm"
          size="sm"
          aria-label="Select status"
          className="min-w-56 max-w-full xxs:max-w-56"
          classNames={{
            base: 'border-onSurface',
          }}
          selectedKeys={status ? [status] : []}
          onSelectionChange={(keys) =>
            setStatus(
              keys === 'all'
                ? undefined
                : (Array.from(keys)[0] as TerminalStatusEnum),
            )
          }
        >
          <>
            {Object.keys(TerminalStatusEnum).map((key) => (
              <SelectItem
                key={TerminalStatusEnum[key as keyof typeof TerminalStatusEnum]}
              >
                {
                  statusesConfig[
                    TerminalStatusEnum[key as keyof typeof TerminalStatusEnum]
                  ]
                }
              </SelectItem>
            ))}
          </>
        </Select>

        <Select
          label="Активность"
          radius="sm"
          size="sm"
          aria-label="Select activity"
          className="min-w-40 max-w-full xxs:max-w-56 xs:max-w-40"
          classNames={{
            base: 'border-onSurface',
          }}
          selectedKeys={
            isActive === true
              ? ['active']
              : isActive === false
                ? ['inactive']
                : []
          }
          onSelectionChange={(keys) => {
            const val = keys === 'all' ? undefined : Array.from(keys)[0];
            setIsActive(
              val === 'active' ? true : val === 'inactive' ? false : undefined,
            );
          }}
        >
          <SelectItem key="active">Активные</SelectItem>
          <SelectItem key="inactive">Неактивные</SelectItem>
        </Select>
      </div>
    </div>
  );
};
