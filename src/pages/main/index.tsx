import { FC, useState } from 'react';
import { useDisclosure } from '@heroui/react';

import { Dashboard } from '@features/dashboard/ui';
import { TerminalsGrid } from '@features/terminals-grid/ui';
import { useTerminalsFilters } from '@features/terminals-filters/hooks';
import { TerminalsFilters } from '@features/terminals-filters/ui';

import { Header } from '@widgets/header';

import {
  useTerminalsList,
  useTerminalDelete,
  useTerminalActive,
  useTerminalsDashboard,
} from '@entities/terminal/hooks';
import { Terminal, TerminalStatusEnum } from '@entities/terminal/model';
import { OrderModal } from '@entities/order/ui';

import { MainLayout } from '@shared/ui/main-layout';
import { OrderTypeEnum } from '@entities/order/model';

const MainPage: FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [currentTerminal, setCurrentTerminal] = useState<Terminal | null>(null);
  const [typeOrder, setOrderType] = useState<OrderTypeEnum | null>(null);

  const filters = useTerminalsFilters();

  const { terminals, isLoading: isLoadingTerminals } = useTerminalsList({
    search: filters.search,
    status: filters.status,
    isActive: filters.isActive,
  });

  const { dashboard, isLoading: isLoadingDashboard } = useTerminalsDashboard();

  const { handleActiveChange } = useTerminalActive({});
  const { handleTerminalDelete } = useTerminalDelete({});

  const handleVerificateTerminal = (terminal: Terminal) => {
    setCurrentTerminal(terminal);
    setOrderType(OrderTypeEnum.CREATED);
    onOpen();
  };

  const handleChangeActive = (terminal: Terminal) => {
    handleActiveChange({ mac: terminal.mac, isActive: !terminal.isActive });
  };

  const handleDeleteTerminal = (terminal: Terminal) => {
    if (terminal.status === TerminalStatusEnum.APPROVED) {
      setCurrentTerminal(terminal);
      setOrderType(OrderTypeEnum.DELETED);
      onOpen();
    } else handleTerminalDelete({ mac: terminal.mac });
  };

  const handleCloseOrderModal = () => {
    onClose();
    setOrderType(null);
  };

  return (
    <>
      <Header />

      <MainLayout classNames={'mt-16'}>
        <div className="flex flex-col py-6 gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-2xl">Управление терминалами</h2>
            <p>Мониторинг и управление терминалами ППС</p>
          </div>

          <Dashboard isLoading={isLoadingDashboard} dashboard={dashboard} />

          <TerminalsFilters {...filters} />

          <TerminalsGrid
            isLoading={isLoadingTerminals}
            terminals={terminals}
            onDelete={handleDeleteTerminal}
            onVerificate={handleVerificateTerminal}
            onActiveChange={handleChangeActive}
          />
        </div>
      </MainLayout>

      {currentTerminal && typeOrder && (
        <OrderModal
          isOpen={isOpen}
          onClose={handleCloseOrderModal}
          terminal={currentTerminal}
          typeOrder={typeOrder}
        />
      )}
    </>
  );
};

export default MainPage;
