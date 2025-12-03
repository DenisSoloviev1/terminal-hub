import { FC, useState } from 'react';
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Textarea,
} from '@heroui/react';

import { Terminal } from '@entities/terminal/model';
import { useOrderTerminal } from '../hooks';
import { OrderTypeEnum } from '../model';

interface OrderModalProps {
  isOpen: boolean;
  terminal: Terminal;
  typeOrder: OrderTypeEnum;
  onClose: VoidFunction;
}

export const OrderModal: FC<OrderModalProps> = ({
  isOpen,
  terminal,
  typeOrder,
  onClose,
}) => {
  const [note, setNote] = useState('');

  const { handleOrderTerminal, isLoading } = useOrderTerminal({
    onSuccess: () => {
      setNote('');
      onClose();
    },
  });

  if (!terminal || !typeOrder) return;

  const titles = {
    CREATED: 'Создание заявки на подключение',
    DELETED: 'Создание заявки на удаление',
  };

  const buttonColor =
    typeOrder === OrderTypeEnum.DELETED ? 'danger' : 'primary';

  return (
    <Modal isOpen={isOpen} size="2xl" onOpenChange={onClose}>
      <ModalContent>
        <ModalHeader className="flex-col gap-3 p-4 xs:p-6">
          <h3 className="text-xl xs:text-2xl font-bold">{titles[typeOrder]}</h3>
        </ModalHeader>
        <ModalBody className="pb-6 p-4 xs:p-6">
          <div className="space-y-3">
            <p>
              Терминал: <strong>{terminal.name}</strong>
            </p>
            <p>
              MAC: <strong>{terminal.mac}</strong>
            </p>
          </div>

          <Textarea
            label="Комментарий"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            rows={3}
            maxLength={100}
            value={note}
            onValueChange={setNote}
          />

          <div className="flex w-full gap-3 pt-4">
            <Button className="w-full" size="lg" radius="sm" onPress={onClose}>
              Назад
            </Button>

            <Button
              className="w-full"
              color={buttonColor}
              radius="sm"
              size="lg"
              isLoading={isLoading}
              spinnerPlacement="end"
              onPress={() =>
                handleOrderTerminal({
                  terminal: {
                    name: terminal.name,
                    terminalId: terminal.terminalId,
                    version: terminal.version,
                    mac: terminal.mac,
                  },
                  note,
                  typeOrder,
                })
              }
            >
              Отправить
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
