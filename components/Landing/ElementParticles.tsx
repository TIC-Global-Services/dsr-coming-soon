"use client";

import { useEffect, useRef } from "react";
import { readScrollProgress, sampleScroll } from "@/components/Reusable/scrollProgress";
import { infinityBackgroundTrack } from "@/data/Content/InfinityJourney";

const layers = {
  space: { count: 128, color: "#f3eaff", drift: [0, 0], opacity: 0.84 },
  earth: { count: 64, color: "#cbde9f", drift: [0.019, 0.043], opacity: 0.73 },
  fire: { count: 96, color: "#ffc27d", drift: [0.014, -0.105], opacity: 0.88 },
  water: { count: 76, color: "#d4f4ff", drift: [0.009, 0.088], opacity: 0.76 },
  air: { count: 54, color: "#e8fffa", drift: [0.108, -0.011], opacity: 0.54 },
};

type Element = keyof typeof layers;
type Scene = Element | "hero";

type Particle = {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
};

function wrap(value: number) {
  return value - Math.floor(value);
}

function drawParticle(ctx: CanvasRenderingContext2D, element: Element, size: number) {
  ctx.beginPath();

  switch (element) {
    case "space":
      ctx.arc(0, 0, size * 0.46, 0, Math.PI * 2);
      ctx.fill();
      if (size > 2.75) {
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.lineTo(size, 0);
        ctx.moveTo(0, -size * 0.7);
        ctx.lineTo(0, size * 0.7);
        ctx.stroke();
      }
      break;
    case "earth":
      ctx.moveTo(-size * 2, 0);
      ctx.quadraticCurveTo(0, -size * 2, size * 2, -size * 0.15);
      ctx.quadraticCurveTo(0, size * 1.3, -size * 2, 0);
      ctx.fill();
      break;
    case "fire":
      ctx.moveTo(-size * 0.2, size * 2.6);
      ctx.lineTo(size * 0.15, -size * 0.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(size * 0.15, -size * 0.85, size * 0.42, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "water":
      ctx.moveTo(0, -size * 1.6);
      ctx.bezierCurveTo(size * 0.25, -size * 0.45, size * 1.12, 0, size * 0.7, size);
      ctx.quadraticCurveTo(0, size * 1.65, -size * 0.7, size);
      ctx.bezierCurveTo(-size * 1.12, 0, -size * 0.25, -size * 0.45, 0, -size * 1.6);
      ctx.stroke();
      break;
    case "air":
      ctx.moveTo(-size * 9, size);
      ctx.bezierCurveTo(-size * 1.5, size * 2, size * 2, -size * 1.7, size * 11, -size);
      ctx.stroke();
      break;
  }
}

function drawMeteors(
  ctx: CanvasRenderingContext2D,
  time: number,
  width: number,
  height: number,
  opacity: number,
) {
  const cycle = 3.1;
  const lanes = [
    { delay: 0, x: 0.10, y: 0.09, speed: 0.31, length: 1 },
    { delay: 0.75, x: 0.60, y: 0.045, speed: 0.27, length: 0.8 },
  ];

  for (const lane of lanes) {
    if (time < lane.delay) continue;
    const timeInLane = time - lane.delay;
    const age = timeInLane % cycle;
    if (age >= 1.2) continue;

    const offset = wrap(Math.floor(timeInLane / cycle) * 0.618) * 0.07;
    const x = (lane.x + offset + age * lane.speed) * width;
    const y = (lane.y + age * 0.23) * height;
    const tailX = Math.min(190, width * 0.23) * lane.length;
    const tailY = tailX * (height / width) * 0.23 / lane.speed;
    const fade = ctx.createLinearGradient(x - tailX, y - tailY, x, y);
    fade.addColorStop(0, "#cabdff00");
    fade.addColorStop(0.68, "#cbb3ff99");
    fade.addColorStop(1, "#fff9ff");

    ctx.globalAlpha = opacity * Math.min(1, age * 8, (1.2 - age) * 4);
    ctx.lineWidth = 2;
    ctx.strokeStyle = fade;
    ctx.beginPath();
    ctx.moveTo(x - tailX, y - tailY);
    ctx.lineTo(x, y);
    ctx.stroke();

    ctx.fillStyle = "#fff9ff";
    ctx.beginPath();
    ctx.arc(x, y, 2.35, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function ElementParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = Object.fromEntries(
      Object.entries(layers).map(([element, { count }]) => [
        element,
        Array.from({ length: count }, (): Particle => ({
          x: Math.random(),
          y: Math.random(),
          size: 1.3 + Math.random() * 2.05,
          phase: Math.random() * Math.PI * 2,
          speed: 0.55 + Math.random() * 0.85,
        })),
      ]),
    ) as Record<Element, Particle[]>;

    let width = 1;
    let height = 1;
    let frame = 0;
    let last = 0;
    let clock = 0;
    let spaceClock = 0;
    let shootingStarsStarted = false;
    let current = readScrollProgress();
    let target = current;

    const drawLayer = (scene: Scene, opacity: number) => {
      if (scene === "hero" || opacity < 0.005) return;

      const { color, drift, opacity: strength } = layers[scene];
      const count = Math.ceil(particles[scene].length * (width < 600 ? 0.72 : 1));
      const time = reduced.matches ? 0 : clock;
      for (let index = 0; index < count; index++) {
        const { x, y, size, phase, speed } = particles[scene][index];
        const sway = Math.sin(time * speed + phase);
        const px = wrap(x + time * speed * drift[0] + (scene === "earth" ? sway * 0.034 : 0));
        const py = wrap(y + time * speed * drift[1] + (scene === "air" ? sway * 0.023 : 0));
        const edge = Math.min(1, px * 13, py * 13, (1 - px) * 13, (1 - py) * 13);
        const shimmer = scene === "space" || scene === "fire" ? 0.73 + sway * 0.27 : 1;
        const textArea = py > 0.68 ? 0.50 : 1;

        context.save();
        context.translate(px * width, py * height);
        if (scene === "earth") context.rotate(phase + time * speed * 0.8);
        context.fillStyle = color;
        context.strokeStyle = color;
        context.lineWidth = scene === "air" ? 1.2 : 1.05;
        context.lineCap = "round";
        context.globalAlpha = opacity * edge * shimmer * textArea * strength;
        drawParticle(context, scene, size);
        context.restore();
      }

      if (scene === "space" && shootingStarsStarted && !reduced.matches) {
        context.save();
        drawMeteors(context, spaceClock, width, height, opacity);
        context.restore();
      }
    };

    function wake() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function tick(now: number) {
      frame = 0;
      const elapsed = last ? now - last : 33;
      if (!reduced.matches && elapsed < 30) {
        wake();
        return;
      }

      const seconds = Math.min(elapsed, 90) / 1000;
      current = reduced.matches ? target : current + (target - current) * (1 - Math.exp(-6 * seconds));
      const moving = Math.abs(target - current) > 0.00015;
      if (!moving) current = target;
      const { from, to, mix } = sampleScroll(infinityBackgroundTrack, current);
      const spaceOpacity = (from.scene === "space" ? 1 - mix : 0) + (to.scene === "space" ? mix : 0);
      if (spaceOpacity < 0.15) {
        shootingStarsStarted = false;
        spaceClock = 0;
      } else if (spaceOpacity >= 0.55) shootingStarsStarted = true;
      context!.clearRect(0, 0, width, height);

      if (from.scene === to.scene) drawLayer(from.scene, 1);
      else {
        drawLayer(from.scene, 1 - mix);
        drawLayer(to.scene, mix);
      }

      const hasParticles = (from.scene !== "hero" && mix < 0.995) || (to.scene !== "hero" && mix > 0.005);
      if (!reduced.matches && (moving || hasParticles)) {
        last = now;
        clock += seconds;
        if (shootingStarsStarted) spaceClock += seconds;
        wake();
      } else last = 0;
    }

    function scroll() {
      target = readScrollProgress();
      wake();
    }

    function resize() {
      width = Math.max(1, canvas!.clientWidth);
      height = Math.max(1, canvas!.clientHeight);
      const scale = Math.min(window.devicePixelRatio || 1, 1.5, 1800 / Math.max(width, height));
      canvas!.width = Math.round(width * scale);
      canvas!.height = Math.round(height * scale);
      context!.setTransform(canvas!.width / width, 0, 0, canvas!.height / height, 0, 0);
      scroll();
    }

    function visibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      } else scroll();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", scroll);
    resize();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} data-element-particles aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 block h-full w-full" />;
}
