import { useEffect, useRef } from "react";
import "./ShapeGrid.css";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Lightweight canvas grid.
 * - Caps device pixel ratio to limit fill-rate and memory.
 * - Uses one animation loop only while the component is visible.
 * - Stops entirely for reduced-motion users.
 * - Uses a small hover influence instead of per-cell DOM elements.
 */
export default function ShapeGrid({
  cellSize = 48,
  lineWidth = 1,
  direction = "diagonal",
  speed = 0.16,
  lineColor = "rgba(245, 166, 35, 0.16)",
  hoverColor = "rgba(255, 193, 90, 0.9)",
  radius = 1.15,
  trail = 0.42,
  glow = 0.12,
  fillOpacity = 0.045,
  paused = false,
  className = "",
}) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true, desynchronized: true });
    if (!host || !canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const vectors = {
      right: [1, 0],
      left: [-1, 0],
      up: [0, -1],
      down: [0, 1],
      diagonal: [Math.SQRT1_2, -Math.SQRT1_2],
      none: [0, 0],
    };
    const [vx, vy] = vectors[direction] || vectors.diagonal;
    const state = {
      width: 0,
      height: 0,
      dpr: 1,
      offsetX: 0,
      offsetY: 0,
      pointerX: -1000,
      pointerY: -1000,
      pointerActive: false,
      lastFrame: 0,
      raf: 0,
      visible: false,
      alive: true,
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      state.width = Math.max(1, rect.width);
      state.height = Math.max(1, rect.height);
      state.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);
      canvas.style.width = state.width + "px";
      canvas.style.height = state.height + "px";
      draw();
    };

    const draw = () => {
      const { width, height, dpr } = state;
      const size = Math.max(16, cellSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = lineColor;
      ctx.beginPath();

      const startX = ((state.offsetX % size) + size) % size;
      const startY = ((state.offsetY % size) + size) % size;
      for (let x = startX - size; x <= width + size; x += size) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = startY - size; y <= height + size; y += size) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      if (state.pointerActive && !reduceMotion.matches) {
        const reach = size * Math.max(0.5, radius);
        const gradient = ctx.createRadialGradient(
          state.pointerX, state.pointerY, 0,
          state.pointerX, state.pointerY, reach
        );
        gradient.addColorStop(0, hoverColor);
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = clamp(fillOpacity + glow * 0.25, 0, 0.22);
        ctx.fillStyle = gradient;
        ctx.fillRect(
          state.pointerX - reach, state.pointerY - reach,
          reach * 2, reach * 2
        );
        ctx.globalAlpha = 1;
      }
    };

    const frame = (now) => {
      state.raf = 0;
      if (!state.alive || !state.visible || paused || reduceMotion.matches) return;
      if (now - state.lastFrame < 32) {
        state.raf = requestAnimationFrame(frame);
        return;
      }
      const dt = state.lastFrame ? Math.min((now - state.lastFrame) / 1000, 0.05) : 0.032;
      state.lastFrame = now;
      state.offsetX = (state.offsetX + vx * speed * 60 * dt) % cellSize;
      state.offsetY = (state.offsetY + vy * speed * 60 * dt) % cellSize;
      draw();
      state.raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (state.visible && !paused && !reduceMotion.matches && !state.raf) {
        state.raf = requestAnimationFrame(frame);
      }
    };
    const onPointerMove = (event) => {
      const rect = host.getBoundingClientRect();
      state.pointerX = event.clientX - rect.left;
      state.pointerY = event.clientY - rect.top;
      state.pointerActive =
        state.pointerX >= 0 && state.pointerY >= 0 &&
        state.pointerX <= rect.width && state.pointerY <= rect.height;
      draw();
    };
    const onPointerLeave = () => {
      state.pointerActive = false;
      draw();
    };
    const onMotionChange = () => {
      if (reduceMotion.matches) {
        cancelAnimationFrame(state.raf);
        state.raf = 0;
        draw();
      } else {
        wake();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      if (state.visible) wake();
      else {
        cancelAnimationFrame(state.raf);
        state.raf = 0;
        state.lastFrame = 0;
      }
    });
    visibilityObserver.observe(host);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    reduceMotion.addEventListener?.("change", onMotionChange);
    resize();
    state.visible = true;
    wake();

    return () => {
      state.alive = false;
      cancelAnimationFrame(state.raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      reduceMotion.removeEventListener?.("change", onMotionChange);
    };
  }, [cellSize, lineWidth, direction, speed, lineColor, hoverColor, radius, trail, glow, fillOpacity, paused]);

  return (
    <div ref={hostRef} className={`shape-grid ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} className="shape-grid-canvas" />
    </div>
  );
}
