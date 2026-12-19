import { useSyncExternalStore } from 'react';

// True while the given CSS media query matches, updating live as the window
// crosses it. For the few layout choices CSS classes can't make on their own,
// like which side a popover opens toward.
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// Tailwind's `lg` breakpoint, where the app switches from the phone layout.
export const DESKTOP_QUERY = '(min-width: 1024px)';
