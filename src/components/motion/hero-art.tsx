"use client";

import { useEffect, useRef } from "react";

type NodePoint = { x: number; y: number; vx: number; vy: number; r: number; depth: number; phase: number };

export function HeroArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const context = canvasEl.getContext("2d");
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

    const colors = {
      bgTop: "#101D35",
      bgBottom: "#0B1426",
      line: "77,131,197",
      node: "158,194,240",
      glow: "77,131,197",
      wave: "158,194,240",
    };

    function makeNodes() {
      const area = width * height;
      const base = Math.round(Math.max(18, Math.min(52, area / 22000)));
      const count = width < 768 ? Math.round(base * 0.55) : base;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.9,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 2.2,
        depth: 0.35 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeNodes();
      draw(reduced ? 0 : 0.016);
    }

    function drawWave(time: number) {
      const baseY = height * 0.78;
      const amp1 = Math.max(10, height * 0.035);
      const amp2 = Math.max(6, height * 0.02);
      for (let row = 0; row < 5; row++) {
        const rowY = baseY + row * 18;
        const alpha = 0.18 - row * 0.025;
        ctx.fillStyle = `rgba(${colors.wave},${Math.max(0.04, alpha)})`;
        const step = width < 768 ? 16 : 12;
        for (let x = -10; x <= width + 10; x += step) {
          const y = rowY + Math.sin(x * 0.012 + time * 0.0008 + row * 0.7) * amp1 + Math.cos(x * 0.02 - time * 0.0006) * amp2;
          const r = row === 0 ? 1.6 : 1.1;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.beginPath();
      for (let x = 0; x <= width; x += 8) {
        const y = baseY - 8 + Math.sin(x * 0.01 + time * 0.0009) * amp1 * 0.8;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${colors.line},0.14)`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function draw(dt: number) {
      t += dt;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      ctx.clearRect(0, 0, width, height);

      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, colors.bgTop);
      g.addColorStop(1, colors.bgBottom);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(width * 0.72 + pointer.x * 18, height * 0.32 + pointer.y * 10, 20, width * 0.72, height * 0.35, Math.max(width, height) * 0.45);
      glow.addColorStop(0, "rgba(77,131,197,0.22)");
      glow.addColorStop(1, "rgba(77,131,197,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const maxDist = width < 768 ? 110 : 150;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduced) {
          n.x += n.vx + Math.sin(t * 0.0004 + n.phase) * 0.08;
          n.y += n.vy + Math.cos(t * 0.00035 + n.phase) * 0.06;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height * 0.9 + 20;
          if (n.y > height * 0.92) n.y = -20;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22 * ((a.depth + b.depth) / 2);
            ctx.strokeStyle = `rgba(${colors.line},${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x + pointer.x * a.depth * 10, a.y + pointer.y * a.depth * 8);
            ctx.lineTo(b.x + pointer.x * b.depth * 10, b.y + pointer.y * b.depth * 8);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const px = n.x + pointer.x * n.depth * 10;
        const py = n.y + pointer.y * n.depth * 8;
        const blur = (1 - n.depth) * 2.2;
        ctx.save();
        if (blur > 0.6) ctx.filter = `blur(${blur.toFixed(2)}px)`;
        ctx.fillStyle = `rgba(${colors.node},${(0.35 + n.depth * 0.45).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();
        if (n.r > 2.1) {
          ctx.shadowColor = `rgba(${colors.glow},0.55)`;
          ctx.shadowBlur = 10;
          ctx.fillStyle = `rgba(220,236,255,${(0.15 + n.depth * 0.25).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, n.r * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      drawWave(reduced ? 0 : t);

      const vignette = ctx.createRadialGradient(width * 0.35, height * 0.35, Math.min(width, height) * 0.2, width * 0.5, height * 0.5, Math.max(width, height) * 0.8);
      vignette.addColorStop(0, "rgba(16,29,53,0)");
      vignette.addColorStop(1, "rgba(11,20,38,0.45)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    }

    let last = performance.now();
    function frame(now: number) {
      if (!running) return;
      const dt = Math.min(40, now - last);
      last = now;
      draw(dt);
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (running || reduced || !visible) return;
      running = true;
      last = performance.now();
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      window.cancelAnimationFrame(raf);
    }

    function onVisibility() {
      const hidden = document.hidden;
      if (hidden) stop(); else if (visible) start();
    }

    function onPointerMove(e: PointerEvent) {
      if (!finePointer) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.tx = Math.max(-1, Math.min(1, nx));
      pointer.ty = Math.max(-1, Math.min(1, ny));
    }
    function onPointerLeave() { pointer.tx = 0; pointer.ty = 0; }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !document.hidden) start(); else stop();
    }, { threshold: 0.05 });
    io.observe(canvas);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    if (!reduced) start(); else { stop(); draw(0); }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
