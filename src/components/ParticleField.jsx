import { useEffect, useRef } from "react";

export default function ParticleField() {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const hero = canvas?.closest(".portfolio-hero");
		const context = canvas?.getContext("2d", { alpha: true, desynchronized: true });
		if (!canvas || !hero || !context || typeof Path2D === "undefined") return;

		function fieldGeometry(width, height) {
			const mobile = width <= 767;
			let scale = Math.min(1, width / 1440);
			if (mobile) {
				scale = Math.min(
					width / 800,
					0.45,
					Math.max(0, (height * 0.42 - 16) / 511.2),
				);
			}
			const xe = width - 36 * scale;
			const xp = xe - 511.2 * scale;
			const pinchY = mobile ? height * 0.02 + 511.2 * scale : height * 0.42;
			const xs = mobile ? xp - (height + 40 - pinchY) : -72 * scale;
			return {
				scale,
				cy: height * 0.48,
				mobile,
				cx: width * 0.5,
				pinchY,
				xs,
				xp,
				xe,
				scatterHeight: 463.02375 * scale,
				bulbRadius: 149.3625 * scale,
				postPole: 144 * scale,
			};
		}

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		let reduce = motion.matches;
		let dpr = 1;
		let width = 0;
		let height = 0;
		let geometry;
		let raf = 0;
		let last = 0;
		let time = 0;
		let staticDirty = true;
		let inView = true;
		const mouse = {
			x: -1e4,
			y: -1e4,
			sx: -1e4,
			sy: -1e4,
			on: 0,
			inside: false,
		};

		function rng(seed) {
			return function () {
				seed |= 0;
				seed = (seed + 0x6d2b79f5) | 0;
				let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
				value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
				return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
			};
		}

		function clamp(value, min, max) {
			return value < min ? min : value > max ? max : value;
		}

		const random = rng(4242);
		const particleCount = 5200;
		const layerCount = 13;
		const entry = 0.67 / 1.125;
		const exit = 1.025 / 1.125;
		const particles = {
			position: new Float32Array(particleCount),
			line: new Float32Array(particleCount),
			scatter: new Float32Array(particleCount),
			phase: new Float32Array(particleCount),
			speed: new Float32Array(particleCount),
			loose: new Uint8Array(particleCount),
		};

		for (let i = 0; i < particleCount; i++) {
			particles.position[i] = random();
			particles.line[i] =
				(((random() * layerCount) | 0) / (layerCount - 1)) * 2 - 1;
			const gaussian = (random() + random() + random() - 1.5) / 1.5;
			particles.scatter[i] = clamp(gaussian * 1.3, -1.15, 1.15);
			particles.phase[i] = random() * 6.283;
			particles.speed[i] = 0.022 + random() * 0.02;
			particles.loose[i] = ((i * 7919) % 100) < 7 ? 1 : 0;
		}

		const glowColors = ["#587486", "#66879A", "#7897A8", "#91AAB7", "#B0C1C8"];
		const glowAlphas = [0.24, 0.3, 0.36, 0.42, 0.48];

		function stop() {
			if (raf) cancelAnimationFrame(raf);
			raf = 0;
			last = 0;
		}

		function synchronize() {
			if (width <= 0 || height <= 0 || document.hidden || !inView) {
				stop();
				return;
			}
			if (reduce) {
				stop();
				if (staticDirty) {
					draw(0);
					staticDirty = false;
				}
				return;
			}
			if (!raf) {
				last = performance.now();
				raf = requestAnimationFrame(frame);
			}
		}

		function size() {
			const bounds = hero.getBoundingClientRect();
			const nextDpr = Math.min(2, window.devicePixelRatio || 1);
			if (width === bounds.width && height === bounds.height && dpr === nextDpr) {
				return;
			}
			width = bounds.width;
			height = bounds.height;
			geometry = fieldGeometry(width, height);
			dpr = nextDpr;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			mouse.inside = false;
			mouse.on = 0;
			mouse.sx = -1e4;
			mouse.sy = -1e4;
			staticDirty = true;
			synchronize();
		}

		function frame(now) {
			raf = 0;
			if (width <= 0 || height <= 0 || document.hidden || !inView || reduce) {
				stop();
				return;
			}
			const delta = Math.min(0.05, Math.max(0, (now - last) / 1000));
			last = now;
			time += delta;
			draw(delta);
			raf = requestAnimationFrame(frame);
		}

		function draw(delta) {
			const field = geometry;
			const scale = field.scale;
			const dotScale = Math.max(scale, 0.6);
			const centerY = field.cy;
			const scatterStart = field.xs;
			const orderedStart = field.xp;
			const orderedEnd = field.xe;
			const scatterHeight = field.scatterHeight;
			const bulbRadius = field.bulbRadius;

			mouse.on += ((mouse.inside ? 1 : 0) - mouse.on) * Math.min(1, delta * 4);
			if (mouse.inside) {
				if (mouse.sx < -1e3) {
					mouse.sx = mouse.x;
					mouse.sy = mouse.y;
				}
				const smoothing = Math.min(1, delta * 7);
				mouse.sx += (mouse.x - mouse.sx) * smoothing;
				mouse.sy += (mouse.y - mouse.sy) * smoothing;
			}

			const lens = reduce ? 0 : mouse.on;
			const radius = Math.min(width, height) * 0.12;
			const radiusSquared = radius * radius;
			const reach = radiusSquared * 3.2;

			context.setTransform(dpr, 0, 0, dpr, 0, 0);
			context.clearRect(0, 0, width, height);

			const scatterPath = new Path2D();
			const orderedPath = new Path2D();
			const tailPath = new Path2D();
			const glowPaths = Array.from({ length: 5 }, () => new Path2D());

			for (let i = 0; i < particleCount; i++) {
				if (!reduce) {
					particles.position[i] += particles.speed[i] * delta;
					if (particles.position[i] > 1) particles.position[i] -= 1;
				}

				const phase = particles.position[i];
				const x =
					phase < entry
						? scatterStart +
							(phase / entry) * (orderedStart - scatterStart)
						: phase < exit
							? orderedStart +
								((phase - entry) / (exit - entry)) *
									(orderedEnd - orderedStart)
							: orderedEnd +
								((phase - exit) / (1 - exit)) * field.postPole;

				if (
					x >= orderedStart &&
					((i * 2654435761) >>> 0) % 100 >= 66
				) {
					continue;
				}

				let y;
				const line = particles.line[i];
				const scatter = particles.scatter[i];
				const wobble = Math.sin(time * 0.7 + particles.phase[i]) * 0.14;
				let layer = scatterPath;
				let particleRadius = 1.25 * dotScale;
				const loose = particles.loose[i] === 1;

				if (x < orderedStart) {
					const progress = (orderedStart - x) / (orderedStart - scatterStart);
					const blend = Math.pow(progress, 0.75);
					const spread = scatterHeight * Math.pow(progress, 0.85);
					y =
						centerY +
						spread * ((1 - blend) * line + blend * (scatter + wobble));
				} else if (x < orderedEnd) {
					const progress = (x - orderedStart) / (orderedEnd - orderedStart);
					const bulge = Math.pow(Math.sin(Math.PI * progress), 0.92);
					y =
						centerY +
						bulbRadius * line * bulge +
						(scatter * 0.35 + wobble) * (1.2 + 2.6 * bulge) * scale;
					if (loose) y += scatter * bulbRadius * 0.28 * bulge;
					layer = loose ? scatterPath : orderedPath;
					particleRadius = 1.35 * dotScale;
				} else {
					const progress = (x - orderedEnd) / field.postPole;
					y =
						centerY +
						((scatter + wobble) * (4 + 70 * progress * progress) +
							line * 6 * progress) *
							scale;
					layer = tailPath;
					particleRadius = 1.2 * dotScale;
				}

				let influence = 0;
				if (lens > 0.01) {
					const dx = x - mouse.sx;
					const dy = y - mouse.sy;
					const distanceSquared = dx * dx + dy * dy;
					if (distanceSquared < reach) {
						influence = Math.exp(-distanceSquared / radiusSquared) * lens;
						if (x < orderedStart) {
							const spread =
								scatterHeight *
								Math.pow(
									(orderedStart - x) / (orderedStart - scatterStart),
									0.85,
								);
							y +=
								(centerY + spread * line - y) *
								Math.min(1, influence * 1.5);
						}
					}
				}

				if (influence > 0.06) {
					const glowIndex = Math.min(
						4,
						Math.floor(((influence - 0.06) / 0.94) * 5),
					);
					layer = glowPaths[glowIndex];
					particleRadius += influence * 0.35 * dotScale;
				}

				const plotX = field.mobile ? field.cx + (y - centerY) : x;
				const plotY = field.mobile
					? field.pinchY - (x - orderedStart)
					: y;
				layer.moveTo(plotX + particleRadius, plotY);
				layer.arc(plotX, plotY, particleRadius, 0, 6.2832);
			}

			context.fillStyle = "#7893A1";
			context.globalAlpha = 0.34;
			context.fill(scatterPath);
			context.fillStyle = "#A6BAC4";
			context.globalAlpha = 0.52;
			context.fill(orderedPath);
			context.fillStyle = "#668394";
			context.globalAlpha = 0.3;
			context.fill(tailPath);

			for (let i = 0; i < glowPaths.length; i++) {
				context.globalAlpha = glowAlphas[i];
				context.fillStyle = glowColors[i];
				context.fill(glowPaths[i]);
			}
			context.globalAlpha = 1;
		}

		function handlePointerMove(event) {
			if (reduce) return;
			const bounds = canvas.getBoundingClientRect();
			const field = geometry;
			const pointerX = event.clientX - bounds.left;
			const pointerY = event.clientY - bounds.top;
			mouse.x = field.mobile
				? field.xp + field.pinchY - pointerY
				: pointerX;
			mouse.y = field.mobile
				? field.cy + pointerX - field.cx
				: pointerY;
			mouse.inside = true;
		}

		function handlePointerLeave() {
			mouse.inside = false;
		}

		function handleVisibilityChange() {
			if (document.hidden) mouse.inside = false;
			synchronize();
		}

		function handleIntersection(entries) {
			inView = entries[0]?.isIntersecting ?? true;
			if (!inView) mouse.inside = false;
			synchronize();
		}

		function handleMotionChange() {
			stop();
			reduce = motion.matches;
			mouse.inside = false;
			mouse.on = 0;
			if (reduce) time = 0;
			staticDirty = true;
			synchronize();
		}

		const resizeObserver = new ResizeObserver(size);
		const intersectionObserver = new IntersectionObserver(handleIntersection, {
			threshold: 0,
		});
		resizeObserver.observe(hero);
		intersectionObserver.observe(hero);
		hero.addEventListener("pointermove", handlePointerMove, { passive: true });
		hero.addEventListener("pointerleave", handlePointerLeave);
		document.addEventListener("visibilitychange", handleVisibilityChange);
		motion.addEventListener("change", handleMotionChange);
		size();

		return () => {
			stop();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			hero.removeEventListener("pointermove", handlePointerMove);
			hero.removeEventListener("pointerleave", handlePointerLeave);
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			motion.removeEventListener("change", handleMotionChange);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			className='portfolio-hero-particles'
			aria-hidden='true'
		/>
	);
}
