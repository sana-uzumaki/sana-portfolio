import { useEffect, useRef } from "react";

const MAX_DPR = 1.35;
const MAX_RIPPLES = 24;

export default function HeroFluidBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest(".portfolio-hero");
    const context = canvas?.getContext("2d", { alpha: false, desynchronized: true });
    if (!canvas || !section || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const colors = getComputedStyle(section);
    const palette = {
      base: colors.getPropertyValue("--hero-fluid-base").trim() || "#030806",
      deep: colors.getPropertyValue("--hero-fluid-deep").trim() || "#02150f",
      emerald: colors.getPropertyValue("--hero-fluid-emerald").trim() || "#064e3b",
      glow: colors.getPropertyValue("--hero-fluid-glow").trim() || "#b8f36b",
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let disposed = false;
    let lastTime = 0;
    let lastFrame = 0;
    let pointer = { x: -1000, y: -1000, vx: 0, vy: 0, active: false };
    let ripples = [];

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, coarsePointer.matches ? 1 : MAX_DPR);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0, 0);
    };

    const addRipple = (x, y, strength = 1) => {
      ripples.push({ x, y, radius: 2, alpha: 0.42 * strength, speed: 90 + Math.random() * 45 });
      if (ripples.length > MAX_RIPPLES) ripples.shift();
    };

    const onPointerMove = (event) => {
      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        pointer.active = false;
        return;
      }
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const distance = Math.hypot(dx, dy);
      pointer.vx = dx;
      pointer.vy = dy;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
      if (distance > (coarsePointer.matches ? 15 : 8)) {
        addRipple(x, y, Math.min(1.25, distance / 42));
      }
    };

    const onPointerDown = (event) => {
      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
        addRipple(x, y, 1.25);
      }
    };

    const drawAtmosphere = () => {
      const background = context.createLinearGradient(0, 0, width, height);
      background.addColorStop(0, palette.base);
      background.addColorStop(0.48, palette.deep);
      background.addColorStop(1, "#020504");
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);

      const glow = context.createRadialGradient(
        width * 0.62, height * 0.48, 0,
        width * 0.62, height * 0.48, Math.max(width, height) * 0.72
      );
      glow.addColorStop(0, palette.emerald + "88");
      glow.addColorStop(0.48, palette.emerald + "35");
      glow.addColorStop(1, "transparent");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const haze = context.createRadialGradient(
        width * 0.18, height * 0.82, 0,
        width * 0.18, height * 0.82, width * 0.58
      );
      haze.addColorStop(0, palette.glow + "13");
      haze.addColorStop(1, "transparent");
      context.fillStyle = haze;
      context.fillRect(0, 0, width, height);
    };

    const drawFluidLayer = (time, layer) => {
      const yBase = height * (0.38 + layer * 0.095);
      const amplitude = height * (0.035 + layer * 0.008);
      const phase = time * (0.00016 + layer * 0.000025);
      const step = coarsePointer.matches ? 12 : 7;

      context.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const waveA = Math.sin(x * 0.0042 + phase + layer * 1.3) * amplitude;
        const waveB = Math.sin(x * 0.009 - phase * 0.72 + layer) * amplitude * 0.34;
        const waveC = Math.sin(x * 0.0018 + phase * 0.45) * amplitude * 0.55;
        let displacement = waveA + waveB + waveC;

        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = yBase - pointer.y;
          const distance = Math.hypot(dx, dy);
          const influence = Math.exp(-distance / Math.max(110, width * 0.16));
          displacement += Math.sin(distance * 0.035 - time * 0.004) * influence * 30;
          displacement += (pointer.vy * 0.12 + pointer.vx * 0.035) * influence;
        }

        const y = yBase + displacement;
        if (x === -step) context.moveTo(x, y);
        else context.lineTo(x, y);
      }

      context.lineTo(width + 10, height + 10);
      context.lineTo(-10, height + 10);
      context.closePath();

      const gradient = context.createLinearGradient(0, yBase - amplitude * 2, 0, height);
      gradient.addColorStop(0, layer === 0 ? palette.glow + "18" : palette.emerald + "42");
      gradient.addColorStop(0.26, palette.emerald + (layer === 0 ? "48" : "68"));
      gradient.addColorStop(1, "#010403");
      context.fillStyle = gradient;
      context.fill();

      context.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const y = yBase
          + Math.sin(x * 0.0042 + phase + layer * 1.3) * amplitude
          + Math.sin(x * 0.009 - phase * 0.72 + layer) * amplitude * 0.34;
        if (x === -step) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = palette.glow + (layer === 0 ? "42" : "20");
      context.lineWidth = layer === 0 ? 1.15 : 0.8;
      context.shadowColor = palette.emerald;
      context.shadowBlur = layer === 0 ? 18 : 10;
      context.stroke();
      context.shadowBlur = 0;
    };

    const drawRipples = (delta) => {
      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index];
        ripple.radius += ripple.speed * delta;
        ripple.alpha *= Math.pow(0.12, delta);
        for (let ring = 0; ring < 2; ring += 1) {
          context.beginPath();
          context.ellipse(
            ripple.x, ripple.y,
            ripple.radius + ring * 13,
            (ripple.radius + ring * 13) * 0.38,
            -0.12, 0, Math.PI * 2
          );
          context.strokeStyle = palette.glow + Math.max(0, Math.round(ripple.alpha * (ring ? 95 : 150))).toString(16).padStart(2, "0");
          context.lineWidth = ring ? 0.7 : 1.1;
          context.shadowColor = palette.glow;
          context.shadowBlur = ring ? 8 : 15;
          context.stroke();
          context.shadowBlur = 0;
        }
        if (ripple.alpha < 0.012) ripples.splice(index, 1);
      }
    };

    const draw = (time, delta) => {
      drawAtmosphere();
      for (let layer = 3; layer >= 0; layer -= 1) drawFluidLayer(time, layer);
      drawRipples(delta);
    };

    const animate = (time) => {
      if (disposed || !visible || document.hidden) return;
      if (time - lastFrame < 1000 / 30) {
        frame = window.requestAnimationFrame(animate);
        return;
      }
      const delta = lastFrame ? Math.min((time - lastFrame) / 1000, 0.05) : 0;
      lastFrame = time;
      lastTime = time;
      draw(time, delta);
      if (!motionQuery.matches) frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (disposed || !visible || document.hidden) return;
      window.cancelAnimationFrame(frame);
      lastTime = 0;
      lastFrame = 0;
      frame = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else window.cancelAnimationFrame(frame);
    }, { threshold: 0.01 });
    observer.observe(section);

    const onVisibilityChange = () => {
      if (document.hidden) window.cancelAnimationFrame(frame);
      else start();
    };
    const onMotionChange = () => {
      if (motionQuery.matches) {
        window.cancelAnimationFrame(frame);
        draw(0, 0);
      } else start();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);
    resize();

    if (motionQuery.matches) draw(0);
    else start();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="portfolio-hero-fluid" aria-hidden="true" />;
}
