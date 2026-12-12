import { useEffect, useCallback } from 'react';

/**
 * Hook to register keyboard shortcuts
 */
export function useKeyboardShortcut(
  key: string,
  callback: (event: KeyboardEvent) => void,
  options?: {
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
    preventDefault?: boolean;
    stopPropagation?: boolean;
    target?: HTMLElement | Document | Window;
    enabled?: boolean;
  }
): void {
  const {
    ctrlKey = false,
    shiftKey = false,
    altKey = false,
    metaKey = false,
    preventDefault = true,
    stopPropagation = false,
    target = window,
    enabled = true,
  } = options || {};

  const callbackRef = useRef(callback);
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;

    const handler = (event: KeyboardEvent) => {
      // Check if modifier keys match
      if (event.ctrlKey !== ctrlKey) return;
      if (event.shiftKey !== shiftKey) return;
      if (event.altKey !== altKey) return;
      if (event.metaKey !== metaKey) return;

      // Check if key matches (case insensitive)
      if (event.key.toLowerCase() !== key.toLowerCase()) return;

      // Ignore if user is typing in an input field
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      if (preventDefault) {
        event.preventDefault();
      }
      if (stopPropagation) {
        event.stopPropagation();
      }

      callbackRef.current(event);
    };

    target.addEventListener('keydown', handler);
    return () => target.removeEventListener('keydown', handler);
  }, [key, ctrlKey, shiftKey, altKey, metaKey, preventDefault, stopPropagation, target, enabled]);
}

/**
 * Hook for multiple keyboard shortcuts
 */
export function useKeyboardShortcuts(
  shortcuts: Array<{
    key: string;
    callback: (event: KeyboardEvent) => void;
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
  }>,
  options?: { enabled?: boolean; target?: HTMLElement | Document | Window }
): void {
  const { enabled = true, target = window } = options || {};
  const shortcutsRef = useRef(shortcuts);

  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);

  useEffect(() => {
    if (!enabled) return;

    const handler = (event: KeyboardEvent) => {
      for (const shortcut of shortcutsRef.current) {
        if (event.ctrlKey !== (shortcut.ctrlKey ?? false)) continue;
        if (event.shiftKey !== (shortcut.shiftKey ?? false)) continue;
        if (event.altKey !== (shortcut.altKey ?? false)) continue;
        if (event.metaKey !== (shortcut.metaKey ?? false)) continue;
        if (event.key.toLowerCase() !== shortcut.key.toLowerCase()) continue;

        const targetEl = event.target as HTMLElement;
        if (
          targetEl.tagName === 'INPUT' ||
          targetEl.tagName === 'TEXTAREA' ||
          targetEl.isContentEditable
        ) {
          continue;
        }

        event.preventDefault();
        shortcut.callback(event);
        break;
      }
    };

    target.addEventListener('keydown', handler);
    return () => target.removeEventListener('keydown', handler);
  }, [enabled, target]);
}

import { useRef } from 'react';