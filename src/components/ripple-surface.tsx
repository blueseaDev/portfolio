"use client";

import { useEffect, useRef } from "react";

/** Simulation cell size in CSS pixels. Smaller is smoother but costs more. */
const CELL = 8;
/** Spacing of the background grid lines in CSS pixels. */
const GRID = 64;
const DAMPING = 0.96;
/** How far (px) the grid lines bend per unit of wave slope. */
const BEND = 5;
/** Cells moving less than this count as still when tracking the active area. */
const ACTIVE = 0.01;
/** The water is updated at most this often (ms). 30 fps is plenty for ripples. */
const FRAME_MS = 1000 / 30;

type Box = { x0: number; y0: number; x1: number; y1: number } | null;

const union = (a: Box, b: Box): Box =>
  !a ? b : !b ? a : { x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) };

/**
 * A water surface behind the whole site. Moving the pointer stirs it, so rings spread
 * out from the cursor: the background grid bends with the waves and the crests catch
 * a soft red-and-white light. A click drops a bigger wave.
 *
 * The waves use the classic two-buffer height-field method on a coarse grid (one cell
 * per 8px). To stay light on machines without a GPU it only simulates and repaints the
 * box around the moving water, runs at 30 fps, and stops its loop entirely when calm.
 */
export function RippleSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Offscreen canvas at simulation resolution for the light on the waves.
    const lightCanvas = document.createElement("canvas");
    const lightCtx = lightCanvas.getContext("2d");
    if (!lightCtx) return;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let current = new Float32Array(0);
    let previous = new Float32Array(0);
    let light: ImageData | null = null;
    /** Cells (inclusive) where the water is moving. */
    let active: Box = null;
    /** Cells painted with light on the previous frame, which must be repainted or cleared. */
    let painted: Box = null;
    let frame = 0;
    let lastTick = 0;

    // Theme colours (CSS variables in globals.css), re-read when the day/night theme switches.
    let gridColor = "rgb(240 240 233 / 0.055)";
    let crest = [255, 236, 228];
    let crestAlpha = 170;
    const readTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      gridColor = cs.getPropertyValue("--ripple-grid").trim() || gridColor;
      const rgb = cs.getPropertyValue("--ripple-crest").trim().split(/\s+/).map(Number);
      if (rgb.length === 3 && rgb.every((n) => n >= 0)) crest = rgb;
      crestAlpha = Number(cs.getPropertyValue("--ripple-crest-alpha")) || 170;
    };

    const clampBox = (b: Box): Box =>
      b && {
        x0: Math.max(1, b.x0),
        y0: Math.max(1, b.y0),
        x1: Math.min(cols - 2, b.x1),
        y1: Math.min(rows - 2, b.y1),
      };

    /** Grid lines in a CSS-pixel rectangle, bent by the waves unless `still`. */
    const drawGrid = (rx: number, ry: number, rw: number, rh: number, still: boolean) => {
      // Nearest-cell slope is smooth enough at this scale.
      const slope = (x: number, y: number, axis: 0 | 1) => {
        if (still) return 0;
        const gx = Math.min(cols - 2, Math.max(1, Math.round(x / CELL + 1)));
        const gy = Math.min(rows - 2, Math.max(1, Math.round(y / CELL + 1)));
        const i = gy * cols + gx;
        return axis === 0 ? current[i + 1] - current[i - 1] : current[i + cols] - current[i - cols];
      };
      const startX = Math.floor(rx / CELL) * CELL;
      const startY = Math.floor(ry / CELL) * CELL;
      ctx.lineWidth = 1;
      ctx.strokeStyle = gridColor;
      ctx.beginPath();
      const offset = (w / 2) % GRID;
      for (let gx = offset + Math.floor((rx - BEND * 4 - offset) / GRID) * GRID; gx <= rx + rw + BEND * 4; gx += GRID) {
        for (let y = startY; y <= ry + rh + CELL; y += CELL) {
          const px = gx + slope(gx, y, 0) * BEND;
          if (y === startY) ctx.moveTo(px, y);
          else ctx.lineTo(px, y);
        }
      }
      for (let gy = Math.floor((ry - BEND * 4) / GRID) * GRID; gy <= ry + rh + BEND * 4; gy += GRID) {
        for (let x = startX; x <= rx + rw + CELL; x += CELL) {
          const py = gy + slope(x, gy, 1) * BEND;
          if (x === startX) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
      }
      ctx.stroke();
    };

    /** Whole canvas, flat water: a single static grid. */
    const renderStill = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGrid(0, 0, w, h, true);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / CELL) + 2;
      rows = Math.ceil(h / CELL) + 2;
      current = new Float32Array(cols * rows);
      previous = new Float32Array(cols * rows);
      lightCanvas.width = cols;
      lightCanvas.height = rows;
      light = lightCtx.createImageData(cols, rows);
      active = null;
      painted = null;
      renderStill();
    };

    const step = () => {
      // Waves travel at most one cell per step, so look one cell beyond the active box.
      const b = clampBox(active && { x0: active.x0 - 1, y0: active.y0 - 1, x1: active.x1 + 1, y1: active.y1 + 1 });
      if (!b) return;
      let next: Box = null;
      for (let y = b.y0; y <= b.y1; y++) {
        for (let x = b.x0; x <= b.x1; x++) {
          const i = y * cols + x;
          const v =
            ((current[i - 1] + current[i + 1] + current[i - cols] + current[i + cols]) * 0.5 - previous[i]) *
            DAMPING;
          previous[i] = v;
          if (v > ACTIVE || v < -ACTIVE) {
            if (!next) next = { x0: x, y0: y, x1: x, y1: y };
            else {
              if (x < next.x0) next.x0 = x;
              if (x > next.x1) next.x1 = x;
              if (y < next.y0) next.y0 = y;
              next.y1 = y;
            }
          }
        }
      }
      const swap = current;
      current = previous;
      previous = swap;
      active = next;
    };

    /** Repaint only the cells that moved this frame or last frame. */
    const renderDirty = () => {
      const cells = clampBox(union(active, painted));
      if (!cells || !light) return;
      // Margin covers the scaled-up light's soft edge and the bent grid lines.
      const m = 2;
      const cx0 = Math.max(0, cells.x0 - m);
      const cy0 = Math.max(0, cells.y0 - m);
      const cx1 = Math.min(cols - 1, cells.x1 + m);
      const cy1 = Math.min(rows - 1, cells.y1 + m);
      const rx = (cx0 - 1) * CELL;
      const ry = (cy0 - 1) * CELL;
      const rw = (cx1 - cx0 + 1) * CELL;
      const rh = (cy1 - cy0 + 1) * CELL;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      ctx.clearRect(rx, ry, rw, rh);

      // 1. Light on the wave crests, computed for the dirty cells only and scaled up smoothly.
      const data = light.data;
      for (let y = cy0; y <= cy1; y++) {
        for (let x = cx0; x <= cx1; x++) {
          const i = y * cols + x;
          const p = i * 4;
          if (x === 0 || y === 0 || x === cols - 1 || y === rows - 1) {
            data[p + 3] = 0;
            continue;
          }
          // Light from the upper left: bright on slopes facing it, a red tint on the others.
          const shade = current[i - 1] - current[i + 1] + current[i - cols] - current[i + cols];
          const a = Math.min(1, Math.abs(shade) * 0.9);
          if (shade > 0) {
            data[p] = crest[0]; data[p + 1] = crest[1]; data[p + 2] = crest[2];
          } else {
            data[p] = 230; data[p + 1] = 20; data[p + 2] = 10;
          }
          data[p + 3] = a * crestAlpha;
        }
      }
      const sw = cx1 - cx0 + 1;
      const sh = cy1 - cy0 + 1;
      lightCtx.putImageData(light, 0, 0, cx0, cy0, sw, sh);
      ctx.imageSmoothingEnabled = true;
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(lightCanvas, cx0, cy0, sw, sh, rx, ry, rw, rh);
      ctx.globalCompositeOperation = "source-over";

      // 2. Grid lines, bent by the waves.
      drawGrid(rx, ry, rw, rh, false);
      ctx.restore();

      painted = active;
    };

    const tick = (now: number) => {
      frame = 0;
      if (now - lastTick >= FRAME_MS) {
        lastTick = now;
        step();
        if (active) {
          renderDirty();
        } else {
          // Calm again: zero the leftovers and put back the flat grid, then stop looping.
          current.fill(0);
          previous.fill(0);
          painted = null;
          renderStill();
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const disturb = (x: number, y: number, strength: number, radius: number) => {
      const cx = x / CELL + 1;
      const cy = y / CELL + 1;
      const r = Math.ceil(radius);
      for (let j = -r; j <= r; j++) {
        for (let i = -r; i <= r; i++) {
          const d = Math.hypot(i, j);
          if (d > radius) continue;
          const gx = Math.round(cx + i);
          const gy = Math.round(cy + j);
          if (gx < 1 || gy < 1 || gx >= cols - 1 || gy >= rows - 1) continue;
          // Smooth (cosine) bump so the drop doesn't look blocky.
          current[gy * cols + gx] += strength * 0.5 * (1 + Math.cos((Math.PI * d) / radius));
          active = union(active, { x0: gx, y0: gy, x1: gx, y1: gy });
        }
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const last = { x: 0, y: 0, t: 0, has: false };

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (last.has) {
        const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);
        const dt = Math.max(now - last.t, 8);
        const speed = dist / dt; // px per ms
        // Lay drops along the path so fast moves leave a continuous wake.
        const steps = Math.min(6, Math.ceil(dist / (CELL * 2)));
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          disturb(
            last.x + (e.clientX - last.x) * t,
            last.y + (e.clientY - last.y) * t,
            Math.min(2.4, 0.5 + speed * 1.4) / steps,
            2.6,
          );
        }
      }
      last.x = e.clientX;
      last.y = e.clientY;
      last.t = now;
      last.has = true;
    };
    const onDown = (e: PointerEvent) => disturb(e.clientX, e.clientY, 9, 5);
    const onLeave = () => {
      last.has = false;
    };

    const onTheme = () => {
      readTheme();
      renderStill();
      painted = null;
    };

    readTheme();
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("themechange", onTheme);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("themechange", onTheme);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="ripple-surface" />;
}
