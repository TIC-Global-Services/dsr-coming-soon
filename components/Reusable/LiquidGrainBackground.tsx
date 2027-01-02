"use client";

import { useEffect, useRef } from "react";
import { readScrollProgress, sampleScroll } from "./scrollProgress";

const sceneIndex = { hero: 0, space: 1, earth: 2, fire: 3, water: 4, air: 5 };
type SceneCue = { at: number; scene: keyof typeof sceneIndex };

export interface LiquidGrainBackgroundProps {
  /** Grain strength, 0 to 0.4 */
  grain?: number;
  /** Liquid distortion strength */
  warp?: number;
  /** Drift speed */
  speed?: number;
  /** Render resolution relative to CSS pixels */
  scale?: number;
  /** Frame rate while not scrolling */
  idleFps?: number;
  /** Ordered scene stops along normalized page scroll. */
  scenes?: readonly [SceneCue, ...SceneCue[]];
}

/* Colour stops, top to bottom. Scene 1 takes its look from SHAPE instead. */
const RAMPS: string[][] = [
  ["939496","c9c9c7","d5d5d4","cac9c8","9e9d9c","595959","2c2c2c","131313","090909"],
  ["0b071b","100d26","19173a","282653","3c3a6e","525087","6a669d","807aad","9089b6"],
  ["03231b","073328","1b4939","365e4e","527768","6e9082","88a298","99ada4","a9b9b0"],
  ["250402","330805","4e130b","712415","933b22","b05837","c47651","d0906b","d69e7b"],
  ["0a141a","0d1b24","132533","1a3142","213e54","304f66","4a677d","748a9d","94aab8"],
  ["0b0f12","0f1417","1a2226","2b363a","414d52","5b686c","778386","929ea0","aab3b5"]
];

const COUNT = RAMPS.length;
const SHAPE_W = 96;
const SHAPE_H = 56;
const SHAPE = "+fn49/b19PPx8O/t6+nm4+Dd2tfU0c3Kx8XCwb67uLazsKyppKCbl5KMiIN/e3h2dXV4en2BhYqPlZmfpaqwtbm8v8HDxMXFxMPCv725tK+oopuUi4J4bmVbUUg/OjY0+vn49/b19fTy8fDu7evp5uTh3tvY1tLQzsvJx8XEwr+9urazr6unop2Xko2JhYF+fXx8foGFiY6TmZ6kqa+0ub3Bw8bHyMnJyMfGw8C9uLOspp6WjYR6cGZbUkhAOjUy+Pj49/b19fTz8vDv7u3r6efl4+He3NrY1tTS0dDOzcvIxsPAvbm1sKuloJuVkY2Jh4aFhoiLj5SZnqSpr7S6vsPGycvNzs7OzszLyMXBvLexqqKZkIZ8cWdcUUg/ODQx+Pj39/b19fTz8vHv7+7s6+nn5eTj4eDe3dzb2djY1tXT0c7MycXCvbizraiinZiUkY+Ojo+SlZmfpKmvtbq/xMjMztDS09PT0tHPzcnFwbu1raWckoh9cWdcUUY+NzIx+Pf39vX19fTz8vHw7+7t7Orq6Ofm5OTj4+Lh4ODf3t3c2tjW09DMycS/ubSuqaOfm5eWlZWXm5+kqa+0ur/Eyc3R09XX2NjY19XT0MzIxL63sKeelIl9cWZaTkQ8NTIw9/f29fX19fTz8vDw7+7t7Orq6eno5+bm5ubm5eXl5OPj4eDe29jU0c3IxL64s62opJ+enJudoKSorrO5vsTJzdHU19na29vb2tjW09DLxsC6sqmflIl9b2NXS0E5MzAu9/b19fT08/Py8fDv7u7s6+rq6urq6Onp6enp6enp6ejo5+Xk4d7b2NTQzMbAu7Wwq6ejoaGipaitsre8wsfM0NTY2tze3t7d3dvY1tPNyMO7s6mflId6bWBTRz02MS4s9fTz8/Py8vLx8O/u7e3s6+vr6uvq6uvr6+vr6+zs7Ovr6uno5uPh3trW0czHwby2sKyopqWmqKywtrrAxcrP1Nfa3d/g4ODf393b2NTPycO8s6mekoR3aVtOQjkyLiwr8vLy8vLx8fDw7+/u7e3s6+vr6urq6+vs7O3t7u3t7e3t7ezq6efl4t/b19HMx8G7trGtqqmqrK+zuL3DyM3S1tnc3+Hi4uLi4d/c2dXQysS7sqicj4FyY1VIPTUvLCoq8PDw8PDw7+/u7uzs7Ozr6urq6urq6+vs7O7u7+/v7+/v7u7t6+nn5OHe2tXPysS+ubSwrausrrK2usDFytDU2Nve4eLk4+Pj4d/d2dXPysK6sKSXintrW01BNzEtKikp7u7v7u7u7e3t7Ovq6unp6enp6urq6+zs7e7v8PDw8PDw7+/u7evp5uPg3NjSzcfBu7eyr66usLO4vMHHzNHW2t3g4uPk5eXk4uDd2dTPycC3rJ+RgnNjU0Y7Mi4qKCcn7Ozt7Ovr6+vq6uno5+jn6Ojo6Onq6+zt7e/w8PDw8fHx8PDv7uzq6OXh3dnUzsjCvLezsK+wsrW5vsPJztPY3N/i5OTl5uXk4d/d2NTOx76zppiJeWhYSj00LionJiYn6urq6uno6Ojn5+bl5eXl5ubn5+jp6uvs7e7v8PHx8fHx8fDv7u3r6ebi3tnUzsjCvLezsK+ws7a6v8XK0NXZ3uDi5OXm5uXj4d/c19HLw7mtn5B/bl1NQDYvKycmJSUl5+fn5+bl5eTj4uHi4eLi4+Tl5ufo6uvs7e/v8PHx8vLy8fDv7u3r6ebi3tnUzsjCvLezsK+ws7e7wcfM0dba3uHk5ebm5uXj4N7a1c/HvbOlloVzYVBCNzAsJyYlJCQl4uLi4uHg397e3d3c3d3f4OHi5ebo6evs7e7v8PHy8/Pz8vDv7uzq6OXh3dfSzMbAubSxr66ws7e8wsjO09fb3+Hk5ebm5eTi39vX0crBt6qcinhlU0Q4MCsoJSQkIyMj3Nzd3Nva2dnY19fY2dnb3d7g4+Xn6Ors7e7v8PHy8/Ly8vDv7evp5+Tg29XPysO9trKvra2vs7e9w8nO09jc3+Hk5ebm5eLg3dnUzMS6rqCPfGhXRzoxKygmJCMjIyMi1dXV1NTT0tHR0dHS1NbX2dze4ePl5+rs7e7v8PHy8/Lx8fDv7Oro5eLe2NLMxb+5s6+srK2vs7i+xMrQ1dnd4OLk5eXl4+He2tTOxryxopJ/a1hIPDIsKCUkIyIhIiMjzc3MzMvKysnJysvMztHT1tnd3+Lk5+rs7e3v8PHx8fDw7+/u6+nm497a1c7HwLq0rqupqqyvtLq/xcvQ1tve4OLj5OTj4d7a1c/HvbKklIJuW0k8MiwoJSMiIiEhIiMjw8PBwcDAwMDBw8THys3Q09fb3uHk5+nr7O3u7/Dw8PDv7u3s6efk39vVz8nBurSuqaemqKuvtbvBx8zS19ve4OLj4+Lg3tnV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";

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = [
  "#ifdef GL_FRAGMENT_PRECISION_HIGH",
  "precision highp float;",
  "#else",
  "precision mediump float;",
  "#endif",
  "uniform sampler2D uRamp,uNoise,uShape;",
  "uniform vec2 uRes;",
  "uniform float uTime,uMix,uA,uB,uWarp;",
  "vec3 scene(float id,vec2 p){",
  "  float y=p.y+.035*sin(p.x*3.2+uTime*.25+id*1.7);",
  "  vec3 ramp=texture2D(uRamp,vec2(clamp(y,0.,1.)*.996+.002,(id+.5)/8.)).rgb;",
  "  vec3 shape=texture2D(uShape,clamp(mix(vec2(gl_FragCoord.x/uRes.x,1.-gl_FragCoord.y/uRes.y),p,.55),0.,1.)).rgb;",
  // The Figma hero places a 40% black overlay over the grayscale artwork.
  "  return mix(ramp,shape*.6,step(id,.5));",
  "}",
  "void main(){",
  "  vec2 uv=vec2(gl_FragCoord.x/uRes.x,1.-gl_FragCoord.y/uRes.y);",
  "  vec2 q=uv*vec2(uRes.x/uRes.y,1.)*.22;",
  "  float t=uTime*.006;",
  "  vec2 w1=texture2D(uNoise,q+vec2(t,-t*.7)).rg-.5;",
  "  vec2 w2=texture2D(uNoise,q*1.9+w1*.35+vec2(-t*.8,t)).rg-.5;",
  "  float swell=sin(uMix*3.14159265);",
  "  vec2 p=uv+(w1*.10+w2*.07)*uWarp*(1.+2.2*swell);",
  "  float front=clamp((1.-uv.y)*.55+(w2.x+.5)*.45+w1.y*.2,0.,1.);",
  "  float s=.22;",
  "  float k=smoothstep(front-s,front+s,uMix*(1.+2.*s)-s);",
  "  vec3 col=mix(scene(uA,p),scene(uB,p),k);",
  "  float d=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);",
  "  gl_FragColor=vec4(col+(d-.5)/255.,1.);",
  "}"
].join("\n");

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function segment(p: number) {
  const i = Math.min(COUNT - 1, Math.floor(p));
  const f = clamp01((p - i - 0.08) / 0.84); // short hold on each scene
  return { a: i % COUNT, b: (i + 1) % COUNT, m: f * f * (3 - 2 * f) };
}

/** CSS version of a scene, for phones without WebGL and for the moments before it starts. */
function gradient(a: number, b: number, mix: number) {
  const shade = (scene: number, stop: number, shift: number) =>
    ((parseInt(RAMPS[scene][stop], 16) >> shift) & 255) * (scene === 0 ? 0.6 : 1);
  const stops = RAMPS[a].map((_, stop) => {
    const rgb = [16, 8, 0].map((shift) => Math.round(shade(a, stop, shift) * (1 - mix) + shade(b, stop, shift) * mix));
    return `rgb(${rgb.join(",")})`;
  });
  return `linear-gradient(${stops.join(",")})`;
}

function rampData() {
  const out = new Uint8Array(256 * 8 * 4);
  RAMPS.forEach((stops, row) => {
    const rgb = stops.map((h) => {
      const v = parseInt(h, 16);
      return [v >> 16, (v >> 8) & 255, v & 255];
    });
    for (let x = 0; x < 256; x++) {
      const t = (x / 255) * (rgb.length - 1);
      const i = Math.min(rgb.length - 2, Math.floor(t));
      const o = (row * 256 + x) * 4;
      for (let c = 0; c < 3; c++) out[o + c] = Math.round(rgb[i][c] + (rgb[i + 1][c] - rgb[i][c]) * (t - i));
      out[o + 3] = 255;
    }
  });
  return out;
}

/* Tileable smooth noise, two independent channels */
function noiseData() {
  const N = 256, G = 8;
  const out = new Uint8Array(N * N * 4).fill(255);
  for (let c = 0; c < 2; c++) {
    const g = Array.from({ length: G * G }, Math.random);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const gx = (x / N) * G, gy = (y / N) * G;
        const ix = Math.floor(gx), iy = Math.floor(gy);
        let fx = gx - ix, fy = gy - iy;
        fx = fx * fx * (3 - 2 * fx);
        fy = fy * fy * (3 - 2 * fy);
        const x1 = (ix + 1) % G, y1 = (iy + 1) % G;
        const top = g[iy * G + ix] + (g[iy * G + x1] - g[iy * G + ix]) * fx;
        const bottom = g[y1 * G + ix] + (g[y1 * G + x1] - g[y1 * G + ix]) * fx;
        out[(y * N + x) * 4 + c] = (top + (bottom - top) * fy) * 255;
      }
    }
  }
  return out;
}

function shapeData() {
  const bin = atob(SHAPE);
  const out = new Uint8Array(SHAPE_W * SHAPE_H * 4).fill(255);
  for (let i = 0; i < bin.length; i++) out.fill(bin.charCodeAt(i), i * 4, i * 4 + 3);
  return out;
}

/* One static grain tile, composited by the browser */
function grainTile(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = Math.random() - Math.random();
    d[i] = d[i + 1] = d[i + 2] = r > 0 ? 255 : 0;
    d[i + 3] = Math.abs(r) * 255;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

/* Compiles the program and uploads textures. Returns null if WebGL fails. */
function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    alpha: false, antialias: false, depth: false, stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const program = gl.createProgram()!;
  const shaders = ([[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const).map(([type, src]) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(program, s);
    return s;
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const textures = (
    [
      ["uRamp", 256, 8, rampData(), gl.CLAMP_TO_EDGE],
      ["uNoise", 256, 256, noiseData(), gl.REPEAT],
      ["uShape", SHAPE_W, SHAPE_H, shapeData(), gl.CLAMP_TO_EDGE],
    ] as const
  ).map(([name, w, h, data, wrap], unit) => {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
    return tex;
  });

  const uniform = (n: string) => gl.getUniformLocation(program, n);
  const U = {
    res: uniform("uRes"), time: uniform("uTime"), mix: uniform("uMix"),
    a: uniform("uA"), b: uniform("uB"), warp: uniform("uWarp"),
  };

  return {
    resize(width: number, height: number) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniform2f(U.res, width, height);
    },
    draw(s: ReturnType<typeof segment>, time: number, warp: number) {
      gl.uniform1f(U.a, s.a);
      gl.uniform1f(U.b, s.b);
      gl.uniform1f(U.mix, s.m);
      gl.uniform1f(U.time, time);
      gl.uniform1f(U.warp, warp);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      textures.forEach((t) => gl.deleteTexture(t));
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export default function LiquidGrainBackground({
  grain = 0.16,
  warp = 1,
  speed = 1,
  scale = 0.5,
  idleFps = 30,
  scenes,
}: LiquidGrainBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const grainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = grainRef.current;
    if (!el) return;
    const size = 192;
    el.style.backgroundImage = `url(${grainTile(size)})`;
    el.style.backgroundSize = `${size / Math.min(window.devicePixelRatio || 1, 2)}px`;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer = createRenderer(canvas);
    let quality = scale;
    let target = 0, current = 0;
    let raf = 0, last = 0, lastDraw = 0, time = 0;
    let frames = 0, slow = 0;
    let dirty = true;
    let restores = 0;

    const readScroll = () => {
      target = readScrollProgress();
    };

    const colorsAt = (progress: number) => {
      if (!scenes) return segment(progress * COUNT);
      const { from, to, mix } = sampleScroll(scenes, progress);
      const a = sceneIndex[from.scene];
      const b = sceneIndex[to.scene];
      if (reduced.matches) {
        const scene = mix < 0.5 ? a : b;
        return { a: scene, b: scene, m: 0 };
      }
      return { a, b, m: a === b ? 0 : mix };
    };

    // A lost canvas paints solid white with an error icon, so hide it and show the gradient behind.
    const fallback = () => {
      const { a, b, m } = colorsAt(target);
      canvas.style.visibility = "hidden";
      canvas.parentElement!.style.background = gradient(a, b, m);
    };

    const wake = () => {
      if (!raf && renderer && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const s = Math.min(quality, 720 / Math.max(w, h));
      const width = Math.max(1, Math.round(w * s)), height = Math.max(1, Math.round(h * s));
      if (!dirty && canvas.width === width && canvas.height === height) return;
      renderer?.resize(width, height);
      // Resizing blanks the canvas to black, so redraw before the browser paints.
      renderer?.draw(colorsAt(current), time, warp);
      wake();
    };

    function tick(now: number) {
      raf = 0;
      const dt = last ? Math.min(now - last, 100) : 16;
      last = now;

      const still = reduced.matches;
      const previous = current;
      current += (target - current) * (1 - Math.exp((-6 * dt) / 1000));
      const moving = !still && Math.abs(target - current) > 0.0001;
      if (!moving) current = target;

      // auto quality: render fewer pixels if frames keep dropping
      frames++;
      if (dt > 28) slow++;
      if (frames === 90) {
        if (slow > 30 && quality > 0.2) {
          quality = Math.max(0.2, quality * 0.75);
          resize();
        }
        frames = slow = 0;
      }

      const gap = now - lastDraw;
      if (dirty || previous !== current || (!still && gap >= 1000 / idleFps - 2)) {
        if (!still) time += (Math.min(gap, 100) / 1000) * speed;
        lastDraw = now;
        renderer?.draw(colorsAt(current), time, warp);
        dirty = false;
      }
      if (moving || !still) wake();
      else last = 0;
    }

    const onScroll = () => {
      readScroll();
      if (renderer) wake();
      else fallback();
    };
    const onResize = () => {
      readScroll();
      if (renderer) resize();
      else fallback();
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        last = frames = slow = 0;
        wake();
      }
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      raf = 0;
      renderer = null;
      fallback();
    };
    const onRestored = () => {
      // A second loss means the phone is out of graphics memory; keep the gradient.
      if (++restores > 1) return;
      dirty = true;
      renderer = createRenderer(canvas);
      if (renderer) {
        canvas.style.removeProperty("visibility");
        resize();
      }
    };

    readScroll();
    current = target;
    if (renderer) resize();
    else fallback();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reduced.addEventListener("change", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    // page height can change after mount (route change, images, lazy content)
    const observer = new ResizeObserver(onScroll);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduced.removeEventListener("change", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      renderer?.dispose();
    };
  }, [warp, speed, scale, idleFps, scenes]);

  const layer = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;

  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100lvh", zIndex: -1, pointerEvents: "none", background: gradient(0, 0, 0) }}
    >
      <canvas ref={canvasRef} style={{ ...layer, display: "block" }} />
      <div ref={grainRef} style={{ ...layer, opacity: grain }} />
    </div>
  );
}
