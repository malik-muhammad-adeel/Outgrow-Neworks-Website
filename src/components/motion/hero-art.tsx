"use client";

import { useEffect, useRef, useState } from "react";

type NodePoint = { x: number; y: number; vx: number; vy: number; r: number; depth: number; phase: number };

export function HeroArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // Show headline/buttons first; start canvas work after page load.
    if (document.readyState === "complete") {
      const id = window.setTimeout(() => setReady(true), 50);
      return () => window.clearTimeout(id);
    }
    const onLoad = () => window.setTimeout(() => setReady(true), 50);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    if (!ready || !desktop) return;
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const context = canvasEl.getContext("2d", { alpha: false });
    if (!context) return;
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = context;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let visible = true;
    let nodes: NodePoint[] = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let t = 0;
    const fpsInterval = 1000 / 30;

    const colors = { bgTop: "#101D35", bgBottom: "#0B1426", line: "77,131,197", node: "158,194,240", wave: "158,194,240" };

    let glowSprite: HTMLCanvasElement | null = null;
    function buildGlowSprite() {
      const size = Math.max(240, Math.floor(Math.min(width, height) * 0.9));
      const c = document.createElement("canvas");
      c.width = size; c.height = size;
      const gctx = c.getContext("2d");
      if (!gctx) return;
      const r = size / 2;
      const grad = gctx.createRadialGradient(r, r, r * 0.05, r, r, r);
      grad.addColorStop(0, "rgba(77,131,197,0.22)");
      grad.addColorStop(1, "rgba(77,131,197,0)");
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, size, size);
      glowSprite = c;
    }

    function makeNodes() {
      const area = width * height;
      const base = Math.round(Math.max(12, Math.min(24, area / 45000))); // reduced density
      nodes = Array.from({ length: base }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.9,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.14,
        r: 1 + Math.random() * 1.8,
        depth: 0.35 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeNodes();
      buildGlowSprite();
      draw(0, true);
    }

    function drawWave(time: number) {
      const baseY = height * 0.78;
      const amp1 = Math.max(10, height * 0.035);
      const amp2 = Math.max(6, height * 0.02);
      for (let row = 0; row < 3; row++) {
        const rowY = baseY + row * 20;
        ctx.fillStyle = `rgba(${colors.wave},${Math.max(0.04, 0.16 - row * 0.035)})`;
        for (let x = -10; x <= width + 10; x += 24) {
          const y = rowY + Math.sin(x * 0.012 + time * 0.0008 + row * 0.7) * amp1 + Math.cos(x * 0.02 - time * 0.0006) * amp2;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
      ctx.beginPath();
      for (let x = 0; x <= width; x += 14) {
        const y = baseY - 8 + Math.sin(x * 0.01 + time * 0.0009) * amp1 * 0.8;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${colors.line},0.14)`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function draw(dt: number, force = false) {
      if (!force && !reduced) t += dt;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, colors.bgTop); g.addColorStop(1, colors.bgBottom);
      ctx.fillStyle = g; ctx.fillRect(0, 0, width, height);
      if (glowSprite) ctx.drawImage(glowSprite, width * 0.72 + pointer.x * 18 - glowSprite.width / 2, height * 0.32 + pointer.y * 10 - glowSprite.height / 2);
      const maxDist = 130;
      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx + Math.sin(t * 0.0004 + n.phase) * 0.07;
          n.y += n.vy + Math.cos(t * 0.00035 + n.phase) * 0.05;
          if (n.x < -20) n.x = width + 20; if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height * 0.9 + 20; if (n.y > height * 0.92) n.y = -20;
        }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y; const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            ctx.strokeStyle = `rgba(${colors.line},${((1 - dist / maxDist) * 0.2 * ((a.depth + b.depth) / 2)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x + pointer.x * a.depth * 10, a.y + pointer.y * a.depth * 8);
            ctx.lineTo(b.x + pointer.x * b.depth * 10, b.y + pointer.y * b.depth * 8);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        const px = n.x + pointer.x * n.depth * 10; const py = n.y + pointer.y * n.depth * 8;
        ctx.fillStyle = `rgba(${colors.node},${(0.28 + n.depth * 0.5).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(px, py, n.r + (1 - n.depth) * 0.8, 0, Math.PI * 2); ctx.fill();
      }
      drawWave(reduced ? 0 : t);
      const vignette = ctx.createRadialGradient(width * 0.35, height * 0.35, Math.min(width, height) * 0.2, width * 0.5, height * 0.5, Math.max(width, height) * 0.8);
      vignette.addColorStop(0, "rgba(16,29,53,0)"); vignette.addColorStop(1, "rgba(11,20,38,0.45)");
      ctx.fillStyle = vignette; ctx.fillRect(0, 0, width, height);
    }

    let last = performance.now();
    function frame(now: number) {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      const elapsed = now - last;
      if (elapsed < fpsInterval) return;
      const dt = Math.min(48, elapsed);
      last = now - (elapsed % fpsInterval);
      draw(dt);
    }
    function start() { if (running || reduced || !visible) return; running = true; last = performance.now(); raf = window.requestAnimationFrame(frame); }
    function stop() { running = false; window.cancelAnimationFrame(raf); }
    function onVisibility() { if (document.hidden) stop(); else if (visible) start(); }
    function onPointerMove(e: PointerEvent) {
      if (!finePointer) return;
      const rect = canvas.getBoundingClientRect();
      pointer.tx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      pointer.ty = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    }
    function onPointerLeave() { pointer.tx = 0; pointer.ty = 0; }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas); resize();
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; if (visible && !document.hidden) start(); else stop(); }, { threshold: 0.05 });
    io.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    if (!reduced) start(); else draw(0, true);
    return () => { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onVisibility); window.removeEventListener("pointermove", onPointerMove); window.removeEventListener("pointerleave", onPointerLeave); };
  }, [ready, desktop]);

  // Mobile/touch: static gradient image (no canvas runtime cost). Desktop: animated canvas.
  if (!desktop) {
    return (
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_72%_32%,rgba(77,131,197,0.28),transparent_60%),linear-gradient(180deg,#101D35_0%,#0B1426_100%)]" />
        <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="hg" cx="72%" cy="32%" r="45%"><stop offset="0%" stopColor="#4D83C5" stopOpacity="0.35"/><stop offset="100%" stopColor="#4D83C5" stopOpacity="0"/></radialGradient>
          </defs>
          <rect width="800" height="600" fill="url(#hg)"/>
          {[[120,120],[260,90],[420,150],[580,110],[700,180],[180,260],[340,240],[520,280],[660,240],[140,380],[320,360],[500,390],[680,350]].map(([cx,cy],i)=>(
            <g key={i}><circle cx={cx} cy={cy} r={i%3===0?3:2} fill="#9EC2F0" opacity={0.35 + (i%4)*0.1}/>{i<10 && <line x1={cx} y1={cy} x2={[[260,90],[420,150],[580,110],[700,180],[340,240],[520,280],[660,240],[320,360],[500,390],[680,350]][i][0]} y2={[[260,90],[420,150],[580,110],[700,180],[340,240],[520,280],[660,240],[320,360],[500,390],[680,350]][i][1]} stroke="#4D83C5" strokeOpacity="0.18"/>}</g>
          ))}
          {Array.from({length:40}).map((_,i)=>{const x=i*20; const y=470+Math.sin(i*0.35)*18; return <circle key={i} cx={x} cy={y} r="1.5" fill="#9EC2F0" opacity="0.25"/>})}
          {Array.from({length:30}).map((_,i)=>{const x=i*28; const y=500+Math.sin(i*0.4+1)*12; return <circle key={`b${i}`} cx={x} cy={y} r="1.2" fill="#9EC2F0" opacity="0.16"/>})}
        </svg>
      </div>
    );
  }

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
