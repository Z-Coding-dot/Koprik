import { useSyncExternalStore } from 'react';

const darkMode =
  typeof window === 'undefined' ? null : window.matchMedia('(prefers-color-scheme: dark)');

function subscribe(onChange: () => void) {
  darkMode?.addEventListener('change', onChange);
  return () => darkMode?.removeEventListener('change', onChange);
}

export function useColorScheme() {
  const dark = useSyncExternalStore(
    subscribe,
    () => darkMode?.matches ?? false,
    () => false,
  );
  return dark ? 'dark' : 'light';
}
