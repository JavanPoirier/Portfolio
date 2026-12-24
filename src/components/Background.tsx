import { onSettled } from 'solid-js';
import { drift, onFrame, pointer, prefersStill } from '../lib/motion';

/** Depth: 0 is far (small, slow), 1 is near (large, fast). */
const DEPTHS = [0.1, 0.45, 1];
/** Extra height above and below the screen, so shapes wrap out of sight. */
const MARGIN = 170;
const LINK = 179;
/** Lines are grouped by opacity and drawn in one stroke per group, which is far cheaper than one each. */
const SHADES = 8;

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Position on screen, after parallax. */
  sx: number;
  sy: number;
}
interface Square {
  x: number;
  y: number;
  size: number;
  depth: number;
  angle: number;
  filled: boolean;
}

const wrap = (value: number, length: number) => ((value % length) + length) % length;

/** The particle network and drifting squares behind the page. */
export default function Background() {
  let canvas!: HTMLCanvasElement;

  onSettled(() => {
    const ctx = canvas.getContext('2d')!;
    const still = prefersStill();
    let width = 0;
    let height = 0;
    let layers: Node[][] = [];
    let squares: Square[] = [];

    const draw = (time: number, step: number) => {
      const span = height + 2 * MARGIN;
      const scroll = still ? 0 : drift.scroll;
      const live = pointer.active && !still;
      ctx.clearRect(0, 0, width, height);

      for (const q of squares) {
        ctx.save();
        ctx.translate(
          q.x - drift.x * 130 * q.depth,
          wrap(q.y - scroll * (0.08 + q.depth * 0.5) - drift.y * 90 * q.depth, span) - MARGIN,
        );
        ctx.rotate(q.angle + time * 0.00005 + scroll * (q.filled ? 0.0004 : -0.0004));
        if (q.filled) {
          ctx.fillStyle = 'rgba(102,204,255,.42)';
          ctx.fillRect(-q.size / 2, -q.size / 2, q.size, q.size);
        } else {
          ctx.lineWidth = 2;
          ctx.strokeStyle = 'rgba(9,9,9,.13)';
          ctx.strokeRect(-q.size / 2, -q.size / 2, q.size, q.size);
        }
        ctx.restore();
      }

      layers.forEach((nodes, layer) => {
        const depth = DEPTHS[layer];
        const size = 2 + depth * 5;
        for (const n of nodes) {
          if (!still) {
            n.x += n.vx * step;
            n.y = wrap(n.y + n.vy * step, span);
            if (n.x < 0 || n.x > width) n.vx = n.x < 0 ? Math.abs(n.vx) : -Math.abs(n.vx);
            n.x = Math.max(0, Math.min(width, n.x));
          }
          n.sx = n.x - drift.x * 90 * depth;
          n.sy = wrap(n.y - scroll * (0.05 + depth * 0.42) - drift.y * 60 * depth, span) - MARGIN;
        }

        const shades = Array.from({ length: SHADES }, () => new Path2D());
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const near = 1 - ((a.sx - b.sx) ** 2 + (a.sy - b.sy) ** 2) / LINK ** 2;
            if (near <= 0) continue;
            const path = shades[Math.min(SHADES - 1, Math.floor(near * SHADES))];
            path.moveTo(a.sx, a.sy);
            path.lineTo(b.sx, b.sy);
          }
        }
        ctx.lineWidth = 0.5 + depth;
        shades.forEach((path, i) => {
          ctx.strokeStyle = `rgba(9,9,9,${(0.16 + depth * 0.34) * ((i + 0.5) / SHADES)})`;
          ctx.stroke(path);
        });

        ctx.fillStyle = `rgba(9,9,9,${0.28 + depth * 0.5})`;
        for (const n of nodes) ctx.fillRect(n.sx - size / 2, n.sy - size / 2, size, size);

        if (!live) return;
        // The pointer is a node too: it links to its neighbours and nudges the closest away.
        ctx.lineWidth = 1.6;
        for (const n of nodes) {
          const dx = n.sx - pointer.x;
          const dy = n.sy - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance >= 240) continue;
          ctx.strokeStyle = `rgba(0,140,220,${1 - distance / 240})`;
          ctx.beginPath();
          ctx.moveTo(n.sx, n.sy);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
          if (distance < 110) {
            const push = ((110 - distance) / 110) * 2.4 * step;
            n.x += (dx / distance) * push;
            n.y += (dy / distance) * push;
          }
        }
      });
    };

    const resize = () => {
      // Phones resize when the address bar hides; that alone should not reshuffle everything.
      if (innerWidth === width && Math.abs(innerHeight - height) < 120) return;
      width = innerWidth;
      height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const span = height + 2 * MARGIN;
      const perLayer = Math.round(Math.min(170, (width * span) / 11500) / DEPTHS.length);
      layers = DEPTHS.map(() =>
        Array.from({ length: perLayer }, () => ({
          x: Math.random() * width,
          y: Math.random() * span,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          sx: 0,
          sy: 0,
        })),
      );
      const count = Math.max(5, Math.round(width / 230));
      squares = Array.from({ length: count }, (_, i) => ({
        x: ((i + 0.5) / count) * width,
        y: Math.random() * span,
        size: 50 + Math.random() * 130,
        depth: 0.15 + (i % 4) * 0.3,
        angle: Math.random() * 6,
        filled: i % 2 === 1,
      }));
      if (still) draw(0, 0);
    };

    /** A press sends nearby particles flying. */
    const burst = (event: PointerEvent) => {
      for (const n of layers.flat()) {
        const dx = n.sx - event.clientX;
        const dy = n.sy - event.clientY;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance >= 260) continue;
        n.x += (dx / distance) * (260 - distance) * 0.35;
        n.y += (dy / distance) * (260 - distance) * 0.35;
      }
    };

    resize();
    addEventListener('resize', resize);
    if (still) return () => removeEventListener('resize', resize);
    addEventListener('pointerdown', burst);
    const stop = onFrame(draw);
    return () => {
      stop();
      removeEventListener('resize', resize);
      removeEventListener('pointerdown', burst);
    };
  });

  return <canvas id="net" ref={canvas} aria-hidden="true" />;
}
