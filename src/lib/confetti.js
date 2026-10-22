import { config } from '../config.js';

const COLORS = ['#ff8a3d', '#ffd23f', '#3b4be0', '#2fbf71', '#ff5c8a'];

export function confetti() {
  if (!config.confetti) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999';
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const ps = Array.from({ length: 180 }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 240, y: innerHeight * .4,
    vx: (Math.random() - .5) * 18, vy: -Math.random() * 16 - 5,
    s: 7 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .35,
    c: COLORS[Math.floor(Math.random() * COLORS.length)]
  }));
  const t0 = performance.now();
  const step = (t) => {
    ctx.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => {
      p.vy += .38; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    });
    if (t - t0 < 3200) requestAnimationFrame(step); else c.remove();
  };
  requestAnimationFrame(step);
}
