import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**
 * Reusable IntersectionObserver-based infinite scroll hook.
 * Progressively reveals items as the sentinel element enters the viewport.
 */
export function useInfiniteScroll(items = [], initialCount = 3, step = 3) {
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const sentinelRef = useRef(null);

  const hasMore = visibleCount < items.length;

  const visibleItems = useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount]
  );

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(items.length, prev + step));
  }, [items.length, step]);

  const reset = useCallback(() => {
    setVisibleCount(initialCount);
  }, [initialCount]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: '160px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return {
    visibleItems,
    hasMore,
    totalCount: items.length,
    visibleCount: Math.min(visibleCount, items.length),
    sentinelRef,
    loadMore,
    reset,
  };
}
