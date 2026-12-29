import { useEffect, useState } from 'react';

/**
 * Debounces rapidly changing values (e.g., search/filter inputs)
 * to avoid unnecessary recomputation on every keystroke.
 */
export function useDebouncedValue(value, delay = 220) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
