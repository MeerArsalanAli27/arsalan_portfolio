import { useEffect, useRef, useState } from 'react';

/**
 * Returns [ref, isVisible].
 * Attach `ref` to a wrapper div; the 3D Canvas only mounts when visible.
 * Uses IntersectionObserver with a rootMargin so it loads slightly before entering view.
 */
export function useLazyCanvas(rootMargin = '100px', threshold = 0.01) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin, threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return [ref, isVisible];
}
