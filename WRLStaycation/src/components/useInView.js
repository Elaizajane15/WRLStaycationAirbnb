import { useEffect, useRef, useState } from "react";

// Hook: true while the element is in view.
// once=true  -> stays true after the first reveal (used by counters).
// once=false -> resets when the element drops back below the viewport,
//               so the animation replays every time you scroll down to it.
export function useInView({ once = true, ...options } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(() => typeof window === 'undefined' || !('IntersectionObserver' in window));

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && inView)) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once && entry.boundingClientRect.top > 0) {
        setInView(false);
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px', ...options });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [once ? inView : once]);

  return [ref, inView];
}
