"use client";
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export function EngineLaunch({ className = '' }: { className?: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    let frame = 0;
    const restore = () => {
      try {
        const entry = JSON.parse(sessionStorage.getItem('outgrow-engine-origin') || 'null');
        if (entry?.path !== location.pathname || entry?.id !== link.current?.id) return;
        let attempts = 0;
        const settle = () => {
          attempts++;
          // Let Next restore its route first and wait for the page's layout.
          if (attempts < 3 || (document.documentElement.scrollHeight < entry.scroll + innerHeight && attempts < 60)) {
            frame = requestAnimationFrame(settle);
            return;
          }
          window.scrollTo({ top: entry.scroll, behavior: 'instant' });
          link.current?.focus({ preventScroll: true });
          sessionStorage.removeItem('outgrow-engine-origin');
        };
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(settle);
      } catch { /* Storage is optional. */ }
    };
    window.addEventListener('pageshow', restore);
    restore();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('pageshow', restore); };
  }, []);
  return <Link ref={link} id={`engine-launch-${className.includes('home') ? 'home' : 'footer'}`} href="/engine" className={`inline-flex min-h-11 items-center rounded-full border border-current px-5 py-3 text-sm font-semibold ${className}`} onClick={() => {
    try { sessionStorage.setItem('outgrow-engine-origin', JSON.stringify({ at: Date.now(), path: location.pathname, scroll: scrollY, id: link.current?.id })); } catch { /* Direct-entry exit remains available. */ }
  }}>EXPLORE OUTGROW ENGINE &#8599;</Link>;
}
