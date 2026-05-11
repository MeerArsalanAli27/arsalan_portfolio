import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Full-viewport black curtain wipe for page transitions.
 * Slides DOWN in 300ms then UP in 300ms on every `trigger` change.
 * Exports a DOM div at z-index 9999.
 */
export default function PageTransition({ trigger }) {
  const curtainRef = useRef(null);
  const isFirst    = useRef(true);

  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return; }
    const el = curtainRef.current;
    if (!el) return;

    const tl = gsap.timeline();
    tl.set(el, { scaleY: 0, transformOrigin: 'top center', display: 'block' })
      .to(el, { scaleY: 1, duration: 0.35, ease: 'power3.inOut' })
      .to(el, { scaleY: 0, transformOrigin: 'bottom center', duration: 0.35, ease: 'power3.inOut', delay: 0.05 })
      .set(el, { display: 'none' });
  }, [trigger]);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#000000',
        zIndex: 9999,
        display: 'none',
        transformOrigin: 'top center',
      }}
    />
  );
}
