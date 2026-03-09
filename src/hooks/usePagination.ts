import { useState, useMemo, useCallback } from 'react';

interface PaginationInfo {
  startIndex: number;
  endIndex: number;
  itemsOnCurrentPage: number;
  canNextPage: boolean;
  canPrevPage: boolean;
}

interface UsePaginationReturn extends PaginationInfo {
  currentPage: number;
  totalPages: number;
  setPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

function usePagination(
  totalItems: number,
  itemsPerPage: number = 10,
  initialPage: number = 1
): UsePaginationReturn {
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalItems / itemsPerPage)),
    [totalItems, itemsPerPage]
  );

  // Initialize currentPage safely based on totalPages
  const [currentPage, setCurrentPage] = useState(() =>
    Math.min(initialPage, totalPages)
  );

  // Update currentPage when totalPages changes (without triggering cascading render)
  const setPage = useCallback(
    (page: number) => {
      const pageNumber = Math.max(1, Math.min(page, totalPages));
      setCurrentPage(pageNumber);
    },
    [totalPages]
  );

  const nextPage = useCallback(() => setPage(currentPage + 1), [currentPage, setPage]);
  const prevPage = useCallback(() => setPage(currentPage - 1), [currentPage, setPage]);

  const paginationInfo = useMemo<PaginationInfo>(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage - 1, totalItems - 1);
    const itemsOnCurrentPage = totalItems === 0 ? 0 : endIndex - startIndex + 1;

    return {
      startIndex,
      endIndex,
      itemsOnCurrentPage,
      canNextPage: currentPage < totalPages,
      canPrevPage: currentPage > 1,
    };
  }, [currentPage, itemsPerPage, totalItems, totalPages]);

  return {
    currentPage,
    totalPages,
    ...paginationInfo,
    setPage,
    nextPage,
    prevPage,
  };
}

export default usePagination;