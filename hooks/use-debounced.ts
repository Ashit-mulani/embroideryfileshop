import { useCallback, useRef } from "react";

export function useDebouncedCallback(
  callback: (...args: any[]) => void,
  delay: number,
) {
  const timeoutRef = useRef<number | undefined>(undefined);

  const debounced = useCallback(
    (...args: any[]) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      // @ts-ignore
      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay],
  );

  return debounced;
}
