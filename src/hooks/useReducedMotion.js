import { useEffect, useRef } from 'react';

/**
 * Returns true if the user prefers reduced motion.
 * Safe for SSR — defaults to false on server.
 */
export function useReducedMotion() {
  const prefersRef = useRef(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => { prefersRef.current = e.matches; };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return prefersRef.current;
}
