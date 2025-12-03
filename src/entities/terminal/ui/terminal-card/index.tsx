import { FC } from 'react';
import { Button, Chip } from '@heroui/react';

import { Terminal, TerminalStatusEnum } from '../../model/types';
import { conditionConfig } from '../../config';

import { getTimeDifference } from '@shared/utils/date';
import {
  ClockIcon,
  WarningIcon,
  MACIcon,
  SwitchCrossIcon,
  SwitchIcon,
  TrashIcon,
  VersionIcon,
} from '@shared/ui/icons';

interface TerminalCardProps extends Terminal {
  onDelete: VoidFunction;
  onActiveChange: VoidFunction;
  onVerificate: VoidFunction;
}

export const TerminalCard: FC<TerminalCardProps> = ({
  version,
  mac,
  name,
  lastSeen,
  isActive,
  startedAt,
  hasError,
  status,
  onDelete,
  onActiveChange,
  onVerificate,
}) => {
  const conditionInfo = conditionConfig[status];
  const IconComponent = conditionInfo?.icon;
  const isPending = [
    TerminalStatusEnum.PENDING_VERIFICATION,
    TerminalStatusEnum.PENDING_DELETED,
  ].includes(status);

  return (
    <div className="w-full flex flex-col gap-6 p-4 xs:p-6 border border-gray-200 rounded-xl bg-white">
      <div className="flex flex-col-reverse justify-between gap-4 xxs:gap-8 xxs:flex-row">
        <h4 className="font-bold text-xl">{name}</h4>

        <div className="flex justify-end xxs:justify-start items-center gap-4 xxs:gap-6">
          <Chip color={isActive ? 'success' : 'default'} variant="flat">
            {isActive ? 'Онлайн' : 'Офлайн'}
          </Chip>

          <Button
            isIconOnly
            size="sm"
            radius="md"
            isDisabled={isPending}
            onPress={onDelete}
            startContent={<TrashIcon size={20} />}
          />
        </div>
      </div>

      <div className="w-full flex flex-wrap gap-3 min-h-14">
        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <MACIcon size={16} /> MAC:<span>{mac}</span>
        </div>

        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <VersionIcon size={16} /> Версия:<span>{version}</span>
        </div>

        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <ClockIcon size={16} /> Подключен:
          <span>{getTimeDifference(startedAt)}</span>
        </div>
      </div>

      {conditionInfo ? (
        <Chip
          color={conditionInfo.color}
          variant="flat"
          size="lg"
          radius="sm"
          className="min-w-full"
        >
          <div className="flex justify-center items-center gap-1">
            {IconComponent && <IconComponent size={20} />}{' '}
            <span>{conditionInfo.text}</span>
          </div>
        </Chip>
      ) : hasError ? (
        <Chip
          color="danger"
          variant="flat"
          size="lg"
          radius="sm"
          className="min-w-full"
        >
          <div className="flex justify-center items-center gap-1">
            <WarningIcon size={20} />
            <span>Был активен: {getTimeDifference(lastSeen)}</span>
          </div>
        </Chip>
      ) : (
        <div className="h-8" />
      )}

      {status === TerminalStatusEnum.DECLINED ? (
        <div className="h-10" />
      ) : status === TerminalStatusEnum.CREATED ? (
        <Button radius="sm" className="w-full" onPress={onVerificate}>
          Отправить заявку
        </Button>
      ) : (
        <Button
          radius="sm"
          className="w-full"
          startContent={
            isActive ? <SwitchCrossIcon size={20} /> : <SwitchIcon size={20} />
          }
          color={isActive ? 'danger' : 'primary'}
          isDisabled={isPending}
          onPress={onActiveChange}
        >
          {isActive ? 'Выключить' : 'Включить'}
        </Button>
      )}
    </div>
  );
};
