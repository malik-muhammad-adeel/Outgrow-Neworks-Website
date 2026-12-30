"use client";
import { useEffect, useRef, useState } from 'react';
import { engineCopy, type EngineView } from '@/content/engine';
export function EngineScene({ view }: { view: EngineView }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<{ rotate: (x: number, y: number) => void; reset: () => void } | null>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const active = useRef(view);
  const refresh = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { active.current = view; refresh.current?.(); }, [view]);
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    if (new URLSearchParams(location.search).has('fallback')) return;
    import('./webgl-renderer').then(({ mountEngine }) => {
      if (cancelled || !canvas.current) return;
      try {
        const element = canvas.current;
        const renderer = mountEngine(element, () => engineCopy.systems.findIndex(system => system.id === active.current));
        const lost = (event: Event) => { event.preventDefault(); setReady(false); };
        element.addEventListener('webglcontextlost', lost);
        refresh.current = renderer.refresh; controls.current = renderer;
        cleanup = () => { element.removeEventListener('webglcontextlost', lost); renderer.dispose(); refresh.current = null; controls.current = null; };
        setReady(true);
      } catch { setReady(false); }
    }).catch(() => setReady(false));
    return () => { cancelled = true; cleanup(); };
  }, []);
  return <div className="engine-scene" aria-label="Four connected growth systems"><canvas ref={canvas} className="engine-canvas" tabIndex={ready ? 0 : -1} role="img" aria-label="Rotatable Outgrow assembly. Drag to rotate, use arrow keys, or press Home to reset." onPointerDown={event => { if (!ready || event.button !== 0) return; event.currentTarget.setPointerCapture(event.pointerId); drag.current={id:event.pointerId,x:event.clientX,y:event.clientY}; }} onPointerMove={event => { const previous=drag.current; if (!previous || previous.id!==event.pointerId) return; controls.current?.rotate((event.clientX-previous.x)*.012,(event.clientY-previous.y)*.012);drag.current={id:event.pointerId,x:event.clientX,y:event.clientY}; }} onPointerUp={event => { drag.current=null; if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId); }} onPointerCancel={() => { drag.current=null; }} onLostPointerCapture={() => { drag.current=null; }} onKeyDown={event => { const directions: Record<string,[number,number]>={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.15],ArrowDown:[0,.15]}; if(event.key==='Home'){event.preventDefault();controls.current?.reset();}else if(directions[event.key]){event.preventDefault();controls.current?.rotate(...directions[event.key]);} }} style={{ visibility: ready ? 'visible' : 'hidden' }} />{!ready && <svg className="engine-fallback" viewBox="0 0 500 400" role="img" aria-label="Connected Strategy, Creativity, Distribution and Optimization rings">{[0, 1, 2, 3].map(i => <ellipse key={i} cx="250" cy="200" rx={120 + i * 17} ry={65 + i * 12} transform={`rotate(${i * 40} 250 200)`} fill="none" stroke="#9ec2f0" strokeWidth="2" />)}<path d="M218 230v-40m20 50v-70m20 80V155m20 105V140" stroke="#f7f9fc" strokeWidth="12" /></svg>}{ready && <div className="engine-rotate-help"><span>Drag to rotate 360° · arrow keys to turn</span><button onClick={() => controls.current?.reset()}>Reset view</button></div>}</div>;
}
