import { useCallback, useMemo, useState } from 'react';

/**
 * Reusable client-side pagination hook.
 * Uses useMemo for slice calculation and useCallback for stable navigation handlers.
 */
export function usePagination(items = [], pageSize = 6) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(items.length / pageSize)),
    [items.length, pageSize]
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage, pageSize]);

  const goToPage = useCallback(
    (page) => {
      setCurrentPage(() => Math.max(1, Math.min(totalPages, page)));
    },
    [totalPages]
  );

  const nextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  }, []);

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentPage: safePage,
    totalPages,
    totalItems: items.length,
    paginatedItems,
    hasNext: safePage < totalPages,
    hasPrev: safePage > 1,
    goToPage,
    nextPage,
    prevPage,
    resetPage,
  };
}
