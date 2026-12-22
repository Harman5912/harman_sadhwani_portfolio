import { useEffect, useRef } from 'react';

interface AccretionHeroCanvasProps {
  paused?: boolean;
  tiltDeg?: number;
}

// Directly adapted from Stitch project: Spiral Descent Animation -> BlackHoleAccretion.html
// Tuned into Void Obsidian × Molten Liquid Gold × Champagne Ivory
export default function AccretionHeroCanvas({
  paused = false,
  tiltDeg = 16,
}: AccretionHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const tiltRef = useRef(tiltDeg);
  pausedRef.current = paused;
  tiltRef.current = tiltDeg;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    let W = 0;
    let H = 0;

    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 240 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 1.35,
      a: 0.14 + Math.random() * 0.55,
    }));

    const PARTICLE_COUNT = 1500;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => {
      const u = Math.random();
      const r = 74 + Math.pow(u, 1.52) * 290;
      return {
        r,
        angle: Math.random() * Math.PI * 2,
        speed: 2500 / Math.pow(r, 1.35),
        yJitter: (Math.random() - 0.5) * (4 + (r - 74) * 0.045),
        size: 0.9 + Math.random() * 1.9,
        temp: 1 - (r - 74) / 290,
      };
    });

    let currentTilt = tiltRef.current;
    let yaw = 0;
    let targetYaw = 0;
    let pointerOffset = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      targetYaw = nx * 0.55;
      pointerOffset = ny * 10;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let last = performance.now();
    let raf = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      currentTilt += (tiltRef.current + pointerOffset - currentTilt) * 0.06;
      yaw += (targetYaw - yaw) * 0.06;

      const tilt = (currentTilt * Math.PI) / 180;
      const sinT = Math.sin(tilt);
      const cosT = Math.cos(tilt);

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#070604';
      ctx.fillRect(0, 0, W, H);

      const scaleFactor = Math.min(1.18, Math.max(0.68, W / 1180));
      const cx = W * 0.5;
      const cy = H * 0.48;

      // Gravitational lensed starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        let sx = s.x * W;
        let sy = s.y * H;
        const dx = sx - cx;
        const dy = sy - cy;
        const d = Math.hypot(dx, dy);
        if (d < 190 * scaleFactor) {
          const push = (1 - d / (190 * scaleFactor)) * 32;
          sx += (dx / (d + 1)) * push;
          sy += (dy / (d + 1)) * push;
        }
        ctx.fillStyle = `rgba(254, 243, 199, ${s.a.toFixed(3)})`;
        ctx.fillRect(sx, sy, s.r, s.r);
      }

      // Golden photon sphere & outer Einstein halo
      ctx.globalCompositeOperation = 'lighter';
      const haloR = 300 * scaleFactor;
      const halo = ctx.createRadialGradient(cx, cy, 48 * scaleFactor, cx, cy, haloR);
      halo.addColorStop(0, 'rgba(253, 230, 138, 0.34)');
      halo.addColorStop(0.28, 'rgba(245, 185, 66, 0.16)');
      halo.addColorStop(0.62, 'rgba(180, 110, 24, 0.05)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.fill();

      type QItem = {
        sx: number;
        sy: number;
        persp: number;
        p: (typeof particles)[number];
        doppler: number;
      };
      const backQueue: QItem[] = [];
      const frontQueue: QItem[] = [];

      const activeMotion = !pausedRef.current && !prefersReduced;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        if (activeMotion) p.angle += p.speed * dt;
        const a = p.angle + yaw;
        const rScaled = p.r * scaleFactor;
        const x3 = Math.cos(a) * rScaled;
        const z3 = Math.sin(a) * rScaled;
        const y3 = p.yJitter * scaleFactor;

        const yT = y3 * cosT - z3 * sinT;
        const zT = y3 * sinT + z3 * cosT;

        const doppler = 0.62 + 0.58 * (-Math.sin(a) * 0.45 + Math.cos(a) * -0.5 + 0.5);
        const persp = 740 / (740 - zT);
        const sx = cx + x3 * persp;
        const sy = cy + yT * persp;

        const item = { sx, sy, persp, p, doppler };
        if (zT < 0) backQueue.push(item);
        else frontQueue.push(item);
      }

      const renderParticle = (item: QItem, lensed: boolean) => {
        const { p, doppler, persp } = item;
        let { sx, sy } = item;
        const rMin = 68 * scaleFactor;
        if (lensed) {
          const dx = sx - cx;
          const dy = sy - cy;
          const d = Math.hypot(dx, dy);
          if (d < rMin + 54 * scaleFactor) {
            const bend = Math.max(0, 1 - d / (rMin + 54 * scaleFactor));
            const sign = dy <= 0 ? -1 : 1;
            sy = cy + sign * Math.max(Math.abs(dy), rMin * (0.9 + bend * 0.28));
            sx = cx + dx * (1 + bend * 0.16);
          }
        }
        const alpha = Math.min(1, (0.24 + p.temp * 0.68) * doppler);
        const r = 254;
        const g = Math.round(145 + p.temp * 95 * Math.min(1.15, doppler));
        const b = Math.round(42 + p.temp * 135 * Math.max(0, doppler - 0.48));
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        const sz = p.size * persp;
        ctx.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz);
      };

      for (let i = 0; i < backQueue.length; i++) renderParticle(backQueue[i], true);

      // Event horizon obsidian void core + photon ring
      ctx.globalCompositeOperation = 'source-over';
      const coreR = 64 * scaleFactor;
      const coreGrad = ctx.createRadialGradient(cx, cy, coreR * 0.72, cx, cy, coreR * 1.08);
      coreGrad.addColorStop(0, '#070604');
      coreGrad.addColorStop(0.86, '#070604');
      coreGrad.addColorStop(1, 'rgba(253, 230, 138, 0.25)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 1.04, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(254, 243, 199, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 1.02, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < frontQueue.length; i++) renderParticle(frontQueue[i], false);

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
