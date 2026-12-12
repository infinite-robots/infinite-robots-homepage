"use client";

import Image from "next/image";

import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { NeuralMeshCanvas } from "./NeuralMeshCanvas";
import { OrbitalInfinityArt } from "./OrbitalInfinityArt";

/**
 * Modern cybernetic header backdrop for subpages (Services, Work, About, Contact).
 * Features layered sanctuary art, perspective grid, interactive neural mesh, and parallax orbital core.
 */
export function CyberHeaderBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#060a14]"
    >
      {/* Subtle parallax cybernetic sanctuary art */}
      <ParallaxLayer
        speed={0.18}
        maxOffset={45}
        className="absolute -inset-x-6 -inset-y-12 opacity-45"
      >
        <Image
          src="/art-hero-sanctuary.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_72%] scale-105"
        />
      </ParallaxLayer>

      {/* Atmospheric gradient vignette for crisp text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 95% at 50% 45%, rgba(6, 10, 20, 0.55) 0%, rgba(6, 10, 20, 0.92) 100%)",
        }}
      />

      {/* Precision blueprint grid */}
      <div className="ir-cyber-grid absolute inset-0 opacity-35" />

      {/* Interactive neural constellation */}
      <NeuralMeshCanvas nodeCount={24} className="opacity-70" />

      {/* Parallax orbital infinity art */}
      <ParallaxLayer
        speed={-0.12}
        maxOffset={36}
        mouseDepth={14}
        className="absolute inset-0 flex items-center justify-center opacity-50"
      >
        <OrbitalInfinityArt compact className="h-[135%] w-auto max-w-none" />
      </ParallaxLayer>

      {/* Bottom luminous separator */}
      <div className="absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-[#060a14] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-sky-400/45 to-transparent" />
    </div>
  );
}
