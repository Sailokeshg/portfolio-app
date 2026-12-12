import React, { useEffect, useRef } from "react";

const POINTS = 1400;
const VOLT = "198,243,94";

// Deterministic cloud of points on a jittered sphere (Fibonacci spiral).
function seedPoints() {
  let s = 20261212;
  const rnd = () => {
    s = (s + 0x6d2b79f5) | 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const pts = [];
  for (let i = 0; i < POINTS; i++) {
    const y = 1 - (i / (POINTS - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996323;
    const k = 0.62 + rnd() * 0.42;
    pts.push([Math.cos(a) * r * k, y * k, Math.sin(a) * r * k]);
  }
  return pts;
}

/**
 * Hero backdrop: each dot stands for ~150 documents; every few seconds a
 * handful light up and connect to the centre, the evidence for one answer.
 * `pointer` is a ref holding { x, y } in -1..1, set by the parent section.
 */
const DocumentField = ({ pointer }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const pts = seedPoints();
    const still =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;
    let rx = 0;
    let ry = 0;
    let raf;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.round(w * dpr);
      const H = Math.round(h * dpr);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      const g = canvas.getContext("2d");
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);

      if (!still) t += 0.016;
      rx += (pointer.current.x - rx) * 0.05;
      ry += (pointer.current.y - ry) * 0.05;

      // Wide screens: sphere sits right of the copy. Narrow: behind it, dimmed.
      const wide = w > 900;
      const cx = wide ? w * 0.76 : w * 0.5;
      const cy = wide ? h * 0.44 : h * 0.4;
      const R = Math.min(wide ? w * 0.3 : w * 0.6, h * 0.5);
      const dim = wide ? 1 : 0.35;

      const ay = t * 0.1 + rx * 0.8;
      const ax = 0.32 + ry * 0.45;
      const sa = Math.sin(ay);
      const ca = Math.cos(ay);
      const sb = Math.sin(ax);
      const cb = Math.cos(ax);
      const f = 3.2;
      const project = (p) => {
        const x = p[0] * ca + p[2] * sa;
        const z0 = -p[0] * sa + p[2] * ca;
        const y = p[1] * cb - z0 * sb;
        const z = p[1] * sb + z0 * cb;
        const s = f / (f + z);
        return [cx + x * R * s, cy + y * R * s, z, s];
      };

      const cycle = t / 5 + 0.5;
      const group = Math.floor(cycle);
      const phase = cycle - group;
      const glow = Math.sin(phase * Math.PI);
      const lit = new Set();
      for (let k = 0; k < 9; k++) lit.add((group * 131 + k * 157 + 7) % POINTS);

      const hot = [];
      for (let i = 0; i < POINTS; i++) {
        const q = project(pts[i]);
        if (lit.has(i)) {
          hot.push(q);
          continue;
        }
        const a = (0.18 + 0.82 * (1 - (q[2] + 1.1) / 2.2)) * dim;
        const size = 1.5 * q[3];
        g.fillStyle = `rgba(196,204,216,${(a * 0.8).toFixed(3)})`;
        g.fillRect(q[0] - size / 2, q[1] - size / 2, size, size);
      }

      const o = project([0, 0, 0]);
      g.lineWidth = 1;
      hot.forEach((p) => {
        g.strokeStyle = `rgba(${VOLT},${(0.6 * glow * dim).toFixed(3)})`;
        g.beginPath();
        g.moveTo(o[0], o[1]);
        g.lineTo(p[0], p[1]);
        g.stroke();
        g.fillStyle = `rgba(${VOLT},${((0.3 + 0.7 * glow) * dim).toFixed(3)})`;
        g.beginPath();
        g.arc(p[0], p[1], 3.4 * p[3], 0, Math.PI * 2);
        g.fill();
      });

      g.fillStyle = `rgba(${VOLT},${dim})`;
      g.beginPath();
      g.arc(o[0], o[1], 6, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = `rgba(${VOLT},${((1 - phase) * 0.5 * dim).toFixed(3)})`;
      g.beginPath();
      g.arc(o[0], o[1], 6 + 26 * phase, 0, Math.PI * 2);
      g.stroke();
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [pointer]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 block h-full w-full"
    />
  );
};

export default DocumentField;
