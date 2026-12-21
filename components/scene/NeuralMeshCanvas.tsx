"use client";

import { useEffect, useRef } from "react";

import { ensurePointerMemory, getLastPointer } from "@/lib/pointer-memory";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  pulseOffset: number;
}

interface SignalPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
}

interface NeuralMeshCanvasProps {
  className?: string;
  nodeCount?: number;
  interactive?: boolean;
}

const NODE_COLORS = ["#38bdf8", "#0ca8d3", "#006cdd", "#48d8ff", "#f28b74"];

/** Smoothing time constant (ms) for the cursor position the mesh reacts to. */
const POINTER_FOLLOW_MS = 90;
/** Fade time constant (ms) for the cursor's influence entering/leaving. */
const POINTER_FADE_MS = 260;

/**
 * Interactive 60fps cybernetic neural network mesh canvas.
 * Pauses automatically when offscreen and respects prefers-reduced-motion.
 */
export function NeuralMeshCanvas({
  className = "",
  nodeCount = 46,
  interactive = true,
}: NeuralMeshCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NodePoint[] = [];
    let packets: SignalPacket[] = [];
    const shockwaves: Shockwave[] = [];
    let rafId = 0;
    let isVisible = true;
    // Raw viewport coordinates from the last pointermove, plus the smoothed
    // canvas-space position and a 0..1 influence that fades in and out so the
    // cursor's tether lines never pop on/off or teleport across the canvas.
    ensurePointerMemory();
    const remembered = getLastPointer();
    const pointer = {
      clientX: remembered?.x ?? 0,
      clientY: remembered?.y ?? 0,
      present: remembered !== null,
      x: -9999,
      y: -9999,
      strength: 0,
    };
    let lastFrameTime = 0;

    const updatePointer = (time: number) => {
      const dt = lastFrameTime ? Math.min(64, time - lastFrameTime) : 16;
      lastFrameTime = time;

      // Re-derive canvas coordinates every frame so scrolling under a still
      // cursor stays accurate instead of using a stale rect.
      const rect = canvas.getBoundingClientRect();
      const tx = pointer.clientX - rect.left;
      const ty = pointer.clientY - rect.top;
      const inside =
        pointer.present && tx >= 0 && tx <= width && ty >= 0 && ty <= height;

      const fade = 1 - Math.exp(-dt / POINTER_FADE_MS);
      pointer.strength += ((inside ? 1 : 0) - pointer.strength) * fade;
      if (pointer.strength < 0.001) pointer.strength = 0;

      if (!inside) return;
      if (pointer.strength < 0.05) {
        // Fading in from nothing: appear at the cursor rather than sliding
        // in from wherever it was last seen.
        pointer.x = tx;
        pointer.y = ty;
      } else {
        const follow = 1 - Math.exp(-dt / POINTER_FOLLOW_MS);
        pointer.x += (tx - pointer.x) * follow;
        pointer.y += (ty - pointer.y) * follow;
      }
    };

    const initNodes = () => {
      const count = width < 640 ? Math.min(24, nodeCount) : nodeCount;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: 1.2 + Math.random() * 1.8,
        color: NODE_COLORS[i % NODE_COLORS.length],
        pulseOffset: Math.random() * Math.PI * 2,
      }));
      packets = [];
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) initNodes();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 640 ? 110 : 155;
      const pointerRadius = 190;
      if (interactive && !reduceMotion) updatePointer(time);
      const pointerOn = interactive && pointer.strength > 0;

      // Update positions
      if (!reduceMotion) {
        for (const node of nodes) {
          if (pointerOn) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 24 && dist < pointerRadius) {
              const force =
                (1 - dist / pointerRadius) * 0.018 * pointer.strength;
              node.vx += (dx / dist) * force;
              node.vy += (dy / dist) * force;
            }
          }

          node.vx *= 0.985;
          node.vy *= 0.985;

          const speed = Math.hypot(node.vx, node.vy);
          if (speed < 0.12) {
            node.vx += (Math.random() - 0.5) * 0.04;
            node.vy += (Math.random() - 0.5) * 0.04;
          } else if (speed > 0.9) {
            node.vx = (node.vx / speed) * 0.9;
            node.vy = (node.vy / speed) * 0.9;
          }

          node.x += node.vx;
          node.y += node.vy;

          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      // Draw synaptic edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alphaBase = (1 - dist / maxDist) * 0.24;
            let boost = 0;
            if (pointerOn) {
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const pDist = Math.hypot(pointer.x - midX, pointer.y - midY);
              if (pDist < pointerRadius) {
                boost = (1 - pDist / pointerRadius) * 0.35 * pointer.strength;
              }
            }
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              boost > 0.08
                ? `rgba(72, 216, 255, ${(alphaBase + boost).toFixed(3)})`
                : `rgba(56, 189, 248, ${alphaBase.toFixed(3)})`;
            ctx.lineWidth = boost > 0.08 ? 1.15 : 0.75;
            ctx.stroke();

            // Occasionally spawn signal packets along active links
            if (
              !reduceMotion &&
              packets.length < 14 &&
              Math.random() < 0.0018
            ) {
              packets.push({
                fromIdx: i,
                toIdx: j,
                progress: 0,
                speed: 0.012 + Math.random() * 0.016,
                color: Math.random() < 0.18 ? "#f28b74" : "#48d8ff",
              });
            }
          }
        }
      }

      // Cursor neural tether lines
      if (pointerOn) {
        for (const node of nodes) {
          const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.32 * pointer.strength;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(node.x, node.y);
            ctx.strokeStyle = `rgba(72, 216, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw & advance signal packets
      if (!reduceMotion) {
        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          const from = nodes[p.fromIdx];
          const to = nodes[p.toIdx];
          if (
            !from ||
            !to ||
            Math.hypot(from.x - to.x, from.y - to.y) > maxDist * 1.25
          ) {
            packets.splice(i, 1);
            continue;
          }
          p.progress += p.speed;
          if (p.progress >= 1) {
            packets.splice(i, 1);
            continue;
          }
          const px = from.x + (to.x - from.x) * p.progress;
          const py = from.y + (to.y - from.y) * p.progress;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Advance & draw shockwaves (triggered by interactive header logo pulse)
      if (!reduceMotion && shockwaves.length > 0) {
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const wave = shockwaves[i];
          wave.radius += 11;
          const progress = wave.radius / wave.maxRadius;
          if (progress >= 1) {
            shockwaves.splice(i, 1);
            continue;
          }

          // Gently energize nodes near the shockwave front
          for (const node of nodes) {
            const dx = node.x - wave.x;
            const dy = node.y - wave.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && Math.abs(dist - wave.radius) < 36) {
              const kick = (1 - progress) * 0.45;
              node.vx += (dx / dist) * kick;
              node.vy += (dy / dist) * kick;
            }
          }

          const alpha = (1 - progress) * 0.7;
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
          ctx.strokeStyle = wave.color;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 2.2 * (1 - progress) + 0.6;
          ctx.shadowColor = wave.color;
          ctx.shadowBlur = 16;
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
        }
      }

      // Draw nodes
      const t = time * 0.002;
      for (const node of nodes) {
        const pulse = reduceMotion
          ? 0.75
          : 0.55 + Math.sin(t + node.pulseOffset) * 0.35;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = pulse;
        ctx.fill();

        if (node.radius > 2.2) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 2.4, 0, Math.PI * 2);
          ctx.strokeStyle = node.color;
          ctx.globalAlpha = pulse * 0.25;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      if (!isVisible) return;
      drawFrame(time);
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) drawFrame(0);
    });
    resizeObserver.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (reduceMotion) {
            drawFrame(0);
          } else if (!rafId) {
            rafId = window.requestAnimationFrame(loop);
          }
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.clientX = e.clientX;
      pointer.clientY = e.clientY;
      pointer.present = true;
    };

    // Cursor left the browser window or the tab lost focus: fade out.
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) pointer.present = false;
    };
    const onBlur = () => {
      pointer.present = false;
    };

    const onLogoPulse = () => {
      if (reduceMotion) return;
      const originX = width * 0.5;
      const originY = height * 0.22;
      const maxR = Math.hypot(width, height) * 0.72;
      shockwaves.push({
        x: originX,
        y: originY,
        radius: 10,
        maxRadius: maxR,
        color: shockwaves.length % 2 === 0 ? "#48d8ff" : "#f28b74",
      });

      // Burst extra glowing signal packets across connected nodes
      const maxDist = width < 640 ? 110 : 155;
      for (let i = 0; i < nodes.length && packets.length < 36; i++) {
        for (let j = i + 1; j < nodes.length && packets.length < 36; j++) {
          if (
            Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) <
            maxDist
          ) {
            packets.push({
              fromIdx: i,
              toIdx: j,
              progress: 0,
              speed: 0.025 + Math.random() * 0.02,
              color: Math.random() < 0.3 ? "#f28b74" : "#90f0ff",
            });
            break;
          }
        }
      }
    };

    if (interactive && !reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerout", onPointerOut, {
        passive: true,
      });
      window.addEventListener("blur", onBlur);
      window.addEventListener("ir:logo-pulse", onLogoPulse);
    }

    if (reduceMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      resizeObserver.disconnect();
      io.disconnect();
      if (interactive && !reduceMotion) {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener(
          "pointerout",
          onPointerOut,
        );
        window.removeEventListener("blur", onBlur);
        window.removeEventListener("ir:logo-pulse", onLogoPulse);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [nodeCount, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
