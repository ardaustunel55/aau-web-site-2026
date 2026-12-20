import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], [role="option"], summary, label[for], select, .terminal-code-scroll';
const TEXT_SELECTOR = 'input[type="text"], input[type="email"], input[type="search"], textarea';

export default function CursorFollower() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = null;

    const updateVisibility = (show) => {
      if (visible === show) return;
      visible = show;
      dot.classList.toggle('is-visible', show);
      ring.classList.toggle('is-visible', show);
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        updateVisibility(true);
      }

      const target = e.target;
      if (target instanceof Element) {
        const isText = Boolean(target.closest(TEXT_SELECTOR));
        const isInteractive = !isText && Boolean(target.closest(INTERACTIVE_SELECTOR));
        dot.classList.toggle('is-text', isText);
        ring.classList.toggle('is-text', isText);
        dot.classList.toggle('is-hover', isInteractive);
        ring.classList.toggle('is-hover', isInteractive);
      }
    };

    const handleDown = () => {
      ring.classList.add('is-pressed');
      dot.classList.add('is-pressed');
    };

    const handleUp = () => {
      ring.classList.remove('is-pressed');
      dot.classList.remove('is-pressed');
    };

    const handleLeave = () => {
      updateVisibility(false);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = window.requestAnimationFrame(animate);
    };

    document.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerdown', handleDown, { passive: true });
    document.addEventListener('pointerup', handleUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerdown', handleDown);
      document.removeEventListener('pointerup', handleUp);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
