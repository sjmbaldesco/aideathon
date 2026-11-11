"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

/**
 * Screens that need the whole height (a recording, a practice question, an
 * answer) ask the navigation pill to step aside. A screen that is kept alive
 * off-screen stops asking, because its effects are cleaned up while hidden.
 */
let focused = 0;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useNavHidden(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => focused > 0,
    () => false,
  );
}

/** Render inside a screen to hide the navigation pill while that screen shows. */
export function Focus() {
  useLayoutEffect(() => {
    focused += 1;
    for (const listener of listeners) listener();
    return () => {
      focused -= 1;
      for (const listener of listeners) listener();
    };
  }, []);
  return null;
}
