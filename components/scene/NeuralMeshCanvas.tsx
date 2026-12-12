"use client";

import { useEffect, useRef } from "react";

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

interface NeuralMeshCanvasProps {
  className?: string;
  nodeCount?: number;
  interactive?: boolean;
}

const NODE_COLORS = ["#38bdf8", "#0ca8d3", "#006cdd", "#48d8ff", "#f28b74"];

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
    let rafId = 0;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };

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

      // Update positions
      if (!reduceMotion) {
        for (const node of nodes) {
          if (interactive && pointer.active) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 24 && dist < pointerRadius) {
              const force = (1 - dist / pointerRadius) * 0.018;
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
            if (interactive && pointer.active) {
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const pDist = Math.hypot(pointer.x - midX, pointer.y - midY);
              if (pDist < pointerRadius) {
                boost = (1 - pDist / pointerRadius) * 0.35;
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
      if (interactive && pointer.active) {
        for (const node of nodes) {
          const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.32;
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
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    if (interactive && !reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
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
