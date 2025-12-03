import { useState, useCallback } from 'react';
import { TerminalStatusEnum } from '@entities/terminal/model';

export const useTerminalsFilters = () => {
  const [search, setSearch] = useState<string>('');
  const [status, setStatus] = useState<TerminalStatusEnum>();
  const [isActive, setIsActive] = useState<boolean>();

  const resetFilters = useCallback(() => {
    setSearch('');
    setStatus(undefined);
    setIsActive(undefined);
  }, []);

  return {
    search,
    setSearch,
    status,
    setStatus,
    isActive,
    setIsActive,
    resetFilters,
    hasActiveFilters:
      search !== undefined || status !== undefined || isActive !== undefined,
  };
};
