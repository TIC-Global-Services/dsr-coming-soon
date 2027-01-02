"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  Box3,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  FogExp2,
  HemisphereLight,
  MathUtils,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import type { Object3D } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { readScrollProgress, sampleScroll } from "@/components/Reusable/scrollProgress";
import { infinityBackgroundTrack, infinityCameraTrack } from "@/data/Content/InfinityJourney";

const heroMotionDuration = 4.8;
const heroMotionEnd = 0.055;

const atmosphere = {
  hero: { color: 0x555756, density: 0.003, fill: 0xc7d1dd, haze: 68, corner: 1 },
  water: { color: 0x25465a, density: 0.061, fill: 0x9dbee0, haze: 45, corner: 0.08 },
  earth: { color: 0x275342, density: 0.067, fill: 0xb8cc9f, haze: 46, corner: 0.08 },
  fire: { color: 0x84321e, density: 0.077, fill: 0xe7a377, haze: 43, corner: 0.12 },
  air: { color: 0x425358, density: 0.065, fill: 0xb9d0d3, haze: 46, corner: 0.16 },
  space: { color: 0x33305c, density: 0.015, fill: 0xb8acf0, haze: 59, corner: 0.4 },
};

function disposeModel(model: Object3D) {
  model.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach((material) => material.dispose());
  });
}

export default function InfinityModel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: WebGLRenderer;
    try {
      const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
      if (!context) return;
      renderer = new WebGLRenderer({ canvas, context });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    const scene = new Scene();
    const fog = new FogExp2(0x555756);
    scene.fog = fog;
    const fill = new HemisphereLight(0xf4f8ff, 0x546474, 1.3);
    scene.add(fill);
    const key = new DirectionalLight(0xfff4ec, 2.6);
    key.position.set(-7, 12, -5);
    key.castShadow = true;
    key.shadow.mapSize.set(1536, 1536);
    key.shadow.camera.left = -10;
    key.shadow.camera.right = 10;
    key.shadow.camera.top = 9;
    key.shadow.camera.bottom = -9;
    key.shadow.camera.far = 34;
    key.shadow.normalBias = 0.025;
    key.shadow.bias = -0.00015;
    key.shadow.radius = 2;
    scene.add(key);
    const rim = new DirectionalLight(0xaabed0, 0.82);
    rim.position.set(8, 3, 9);
    scene.add(rim);

    const camera = new PerspectiveCamera(34, 1, 0.12, 90);
    const targetPoint = new Vector3();
    const positionPath = new CatmullRomCurve3(infinityCameraTrack.map(({ pose }) => new Vector3(...pose.position)));
    const targetPath = new CatmullRomCurve3(infinityCameraTrack.map(({ pose }) => new Vector3(...pose.lookAt)));
    const lastCue = infinityCameraTrack.length - 1;
    const nextColor = new Color();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let model: Object3D | undefined;
    let frame = 0;
    let previousTime = 0;
    let heroTime = 0;
    let current = readScrollProgress();
    let desired = current;
    let viewWidth = 1;
    let viewHeight = 1;
    let stopped = false;
    let contextLost = false;

    function wake() {
      if (model && !frame && !contextLost && !document.hidden) {
        frame = requestAnimationFrame(render);
      }
    }

    function render(now: number) {
      frame = 0;
      const elapsed = previousTime ? now - previousTime : 16;
      const reduced = reducedMotion.matches;
      const needsMotion = !reduced && Math.abs(desired - current) > 0.0002;
      if (!needsMotion && previousTime && elapsed < 30 && !reduced) {
        wake();
        return;
      }

      current = needsMotion ? MathUtils.damp(current, desired, 7, Math.min(elapsed, 64) / 1000) : desired;
      const heroBlend = 1 - MathUtils.smoothstep(current, 0.012, heroMotionEnd);
      const heroWeight = reduced ? 0 : heroBlend;
      const wideHero = MathUtils.smoothstep(viewWidth / viewHeight, 0.95, 1.28) * heroBlend;
      if (heroWeight === 0) heroTime = 0;
      else heroTime = Math.min(heroMotionDuration, heroTime + elapsed / 1000);

      // Keep the centre fixed while the intro light and tilt pass across the ribs.
      const heroPhase = heroTime / heroMotionDuration;
      const settle = 1 - MathUtils.smoothstep(heroPhase, 0.53, 1);
      const sweep = Math.sin(heroPhase * Math.PI * 2) * settle * heroWeight;
      const approach = (1 - MathUtils.smoothstep(heroPhase, 0, 0.39)) * heroWeight;
      const heroReveal = 1 - approach * 0.63;
      const heroMoving = heroWeight > 0 && heroTime < heroMotionDuration;

      const { from, to, mix, index, fraction } = sampleScroll(infinityCameraTrack, current);
      const opacity = reduced ? Number(current < 0.813) : 1 - MathUtils.smoothstep(current, 0.784, 0.833);
      canvas!.style.opacity = String(opacity * heroReveal);
      const transition = reduced ? Number(mix >= 0.5) : mix;
      const colors = sampleScroll(infinityBackgroundTrack, current);
      const colorMix = reduced ? Number(colors.mix >= 0.5) : colors.mix;
      const near = atmosphere[colors.from.scene];
      const far = atmosphere[colors.to.scene];
      fog.color.setHex(near.color).lerp(nextColor.setHex(far.color), colorMix);
      fog.density = MathUtils.lerp(near.density, far.density, colorMix);
      fill.color.setHex(near.fill).lerp(nextColor.setHex(far.fill), colorMix);
      let curveStep = fraction;
      if (index === 0) curveStep = fraction ** 2 * (2 - fraction);
      else if (index === lastCue - 1) curveStep = 1 - (1 - fraction) ** 2 * (1 + fraction);
      if (from === to || reduced) {
        const pose = transition === 1 ? to.pose : from.pose;
        camera.position.set(...pose.position);
        targetPoint.set(...pose.lookAt);
      } else {
        const curveProgress = (index + curveStep) / lastCue;
        positionPath.getPoint(curveProgress, camera.position);
        targetPath.getPoint(curveProgress, targetPoint);
      }
      // Leave room for the countdown below the logo on short, wide screens.
      camera.position.lerp(targetPoint, -0.09 * wideHero);
      camera.lookAt(targetPoint);
      camera.rotateZ(MathUtils.lerp(from.pose.roll, to.pose.roll, transition) - sweep * 0.045);
      rim.intensity = 0.82 + Math.sin(heroPhase * Math.PI) * settle * heroWeight * 0.85;
      const lift = MathUtils.lerp(from.pose.lift, to.pose.lift, transition) + wideHero * 0.048;
      camera.setViewOffset(viewWidth, viewHeight, 0, viewHeight * lift, viewWidth, viewHeight);
      canvas!.style.setProperty("--haze-start", `${MathUtils.lerp(near.haze, far.haze, colorMix)}%`);
      canvas!.style.setProperty("--corner-opacity", String(MathUtils.lerp(near.corner, far.corner, colorMix)));
      if (opacity > 0) renderer.render(scene, camera);
      container!.dataset.modelReady = "true";

      const animating = needsMotion || heroMoving;
      previousTime = animating ? now : 0;
      if (animating) wake();
    }

    function scroll() {
      desired = readScrollProgress();
      wake();
    }

    function resize() {
      viewWidth = Math.max(1, canvas!.clientWidth);
      viewHeight = Math.max(1, canvas!.clientHeight);
      const aspect = viewWidth / viewHeight;
      const halfFov = Math.tan(MathUtils.degToRad(17));
      camera.fov = MathUtils.radToDeg(2 * Math.atan(halfFov / Math.min(1, aspect / 1.25)));
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5, 1800 / Math.max(viewWidth, viewHeight)));
      renderer.setSize(viewWidth, viewHeight, false);
      scroll();
    }

    function visibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      } else scroll();
    }

    function loseContext(event: Event) {
      event.preventDefault();
      contextLost = true;
      container!.removeAttribute("data-model-ready");
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function restoreContext() {
      contextLost = false;
      renderer.shadowMap.needsUpdate = true;
      resize();
    }

    new GLTFLoader().load(
      "/model/infinity-logo.glb",
      ({ scene: loaded }) => {
        if (stopped) {
          disposeModel(loaded);
          return;
        }
        // Extend the ribs vertically to match the silhouette in the reference.
        loaded.scale.y = 2.15;
        const center = new Box3().setFromObject(loaded).getCenter(new Vector3());
        loaded.position.set(-center.x, 0, -center.z);
        loaded.traverse((child) => {
          if (child instanceof Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        model = loaded;
        scene.add(model);
        renderer.shadowMap.needsUpdate = true;
        current = readScrollProgress();
        resize();
      },
      undefined,
      () => container.removeAttribute("data-model-ready"),
    );

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    reducedMotion.addEventListener("change", scroll);
    canvas.addEventListener("webglcontextlost", loseContext);
    canvas.addEventListener("webglcontextrestored", restoreContext);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibility);
      reducedMotion.removeEventListener("change", scroll);
      canvas.removeEventListener("webglcontextlost", loseContext);
      canvas.removeEventListener("webglcontextrestored", restoreContext);
      container.removeAttribute("data-model-ready");
      if (model) disposeModel(model);
      key.shadow.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="group pointer-events-none absolute inset-x-0 top-0 z-0 h-svh"
    >
      <Image
        src="/assets/logo/dsr_infinity_logo.png"
        alt=""
        width={285}
        height={211}
        loading="eager"
        className="absolute top-[35%] left-1/2 h-auto w-1/2 max-w-80 -translate-1/2 group-data-[model-ready=true]:invisible"
      />
      <canvas
        ref={canvasRef}
        className="invisible fixed inset-0 h-full w-full [mask-composite:intersect] [mask-image:linear-gradient(#000_var(--haze-start,68%),rgb(0_0_0/32%)_82%,rgb(0_0_0/7%)_100%),radial-gradient(ellipse_58%_52%_at_0_0,rgb(0_0_0/var(--corner-opacity,1)),#000_100%)] group-data-[model-ready=true]:visible"
      />
    </div>
  );
}
