import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { addToast } from '@heroui/toast';

import { terminalApi } from '@entities/terminal/api';
import {
  TerminalStatusEnum,
  TerminalListResponse,
} from '@entities/terminal/model';
import {
  OrderStatusEnum,
  OrderTerminalRealtimeResponse,
  OrderTypeEnum,
} from '../model/types';

import { socketInstance } from '@shared/api/socket';

export const useOrderTerminalRealtimeUpdates = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribeOrderStatus =
      socketInstance.subscribe<OrderTerminalRealtimeResponse>(
        'order:status',
        (data) => {
          if (data.info.order.status === OrderStatusEnum.DECLINED) {
            return;
          }

          if (data.info.order.typeOrder === OrderTypeEnum.CREATED) {
            queryClient.setQueryData<TerminalListResponse>(
              [terminalApi.baseKey, 'list'],
              (old) => {
                if (!old?.terminals || !Array.isArray(old.terminals)) {
                  return old;
                }

                const exists = old.terminals.some(
                  (terminal) => terminal.mac === data.info.order.mac,
                );

                if (exists) {
                  return {
                    terminals: old.terminals.map((terminal) =>
                      terminal.mac === data.info.order.mac
                        ? { ...terminal, status: TerminalStatusEnum.APPROVED }
                        : terminal,
                    ),
                  };
                }

                return old;
              },
            );
          }

          if (data.info.order.typeOrder === OrderTypeEnum.DELETED) {
            queryClient.setQueryData<TerminalListResponse>(
              [terminalApi.baseKey, 'list'],
              (old) => {
                if (!old?.terminals || !Array.isArray(old.terminals)) {
                  return old;
                }

                const exists = old.terminals.some(
                  (terminal) => terminal.mac === data.info.order.mac,
                );

                if (exists) {
                  return {
                    terminals: old.terminals.filter(
                      (terminal) => terminal.mac !== data.info.order.mac,
                    ),
                  };
                }

                return old;
              },
            );
          }

          addToast({
            title: data.message,
            description: data.info.order.note,
          });
        },
      );

    return () => {
      unsubscribeOrderStatus();
    };
  }, []);
};
