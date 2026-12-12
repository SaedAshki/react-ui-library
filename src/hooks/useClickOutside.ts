import { useEffect, useRef, useCallback } from 'react';

/**
 * Hook to detect clicks outside an element
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(
  handler: (event: MouseEvent | TouchEvent) => void,
  options?: { enabled?: boolean; capture?: boolean }
): React.RefObject<T> {
  const { enabled = true, capture = false } = options || {};
  const ref = useRef<T>(null);
  const handlerRef = useRef(handler);

  // Keep handler ref up to date
  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!enabled) return;

    const listener = (event: MouseEvent | TouchEvent) => {
      const el = ref.current;
      if (!el || el.contains(event.target as Node)) {
        return;
      }
      handlerRef.current(event);
    };

    document.addEventListener('mousedown', listener, capture);
    document.addEventListener('touchstart', listener, capture);

    return () => {
      document.removeEventListener('mousedown', listener, capture);
      document.removeEventListener('touchstart', listener, capture);
    };
  }, [enabled, capture]);

  return ref;
}

/**
 * Hook for multiple refs with click outside detection
 */
export function useClickOutsideMultiple<T extends HTMLElement = HTMLElement>(
  handlers: Array<{ ref: React.RefObject<T>; handler: (event: MouseEvent | TouchEvent) => void }>,
  options?: { enabled?: boolean }
): void {
  const { enabled = true } = options || {};
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  }, [handlers]);

  useEffect(() => {
    if (!enabled) return;

    const listener = (event: MouseEvent | TouchEvent) => {
      for (const { ref, handler } of handlersRef.current) {
        const el = ref.current;
        if (el && !el.contains(event.target as Node)) {
          handler(event);
        }
      }
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [enabled]);
}