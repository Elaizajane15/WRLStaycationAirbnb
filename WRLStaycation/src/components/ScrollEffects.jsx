import { useEffect } from 'react';

/*
  Global scroll-driven effects. Mark elements with:
    data-parallax="0.3"   layer drifts slower than the page (higher = more drift)
    data-scroll-fade      content fades and lifts away as its section scrolls out
    data-skew             leans with scroll speed (eases back when scrolling stops)
  Re-scans whenever `page` changes. Disabled for reduced-motion users.
*/
export default function ScrollEffects({ page }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let parallax = [], fades = [], skews = [];
    let raf = null, lastY = window.scrollY, skew = 0;

    const collect = () => {
      parallax = [...document.querySelectorAll('[data-parallax]')];
      fades = [...document.querySelectorAll('[data-scroll-fade]')];
      skews = [...document.querySelectorAll('[data-skew]')];
    };

    const frame = () => {
      raf = null;
      const vh = window.innerHeight;
      const y = window.scrollY;

      for (const el of parallax) {
        const box = (el.parentElement || el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) continue;
        const speed = parseFloat(el.dataset.parallax) || 0.3;
        const offset = -(box.top + box.height / 2 - vh / 2) * speed;
        el.style.setProperty('--py', `${offset.toFixed(1)}px`);
      }

      for (const el of fades) {
        const box = (el.parentElement || el).getBoundingClientRect();
        const p = Math.min(Math.max(-box.top / (box.height * 0.75), 0), 1);
        el.style.opacity = String(1 - p);
        el.style.setProperty('--fy', `${(p * 120).toFixed(1)}px`);
        el.style.setProperty('--fs', String(1 - p * 0.06));
      }

      // Velocity-based lean, eased toward zero.
      const v = y - lastY;
      lastY = y;
      skew += (Math.max(Math.min(v * 0.15, 6), -6) - skew) * 0.18;
      for (const el of skews) el.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
      if (Math.abs(skew) > 0.02) raf = requestAnimationFrame(frame);
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };

    // Wait a frame so the new page is in the DOM.
    const start = requestAnimationFrame(() => { collect(); frame(); });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(start);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [page]);

  return null;
}
