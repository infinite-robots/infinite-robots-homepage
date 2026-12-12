import { ReactNode } from "react";

import { CyberHeaderBackdrop } from "@/components/scene/CyberHeaderBackdrop";

interface SlimPageHeaderProps {
  title: string;
  description?: ReactNode;
}

export function SlimPageHeader({ title, description }: SlimPageHeaderProps) {
  return (
    <section className="relative isolate flex min-h-[230px] w-full flex-col items-center justify-center overflow-hidden bg-[#060a14] py-16 text-center md:py-24">
      <CyberHeaderBackdrop />

      <div className="container relative mx-auto flex flex-col items-center gap-4 px-6">
        <div className="flex flex-col items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.22em] text-sky-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#48d8ff] shadow-[0_0_8px_#48d8ff]" />
            Infinite Robots
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] md:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="max-w-3xl text-lg leading-relaxed text-zinc-200/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] md:text-xl">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
