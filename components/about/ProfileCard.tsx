"use client";

import Image from "next/image";

import { SpotlightCard } from "@/components/motion/SpotlightCard";

interface ProfileCardProps {
  name: string;
  title: string;
  bio: string;
  imageUrl?: string;
  /** Personal site. When set, the name links to it. */
  href?: string;
}

export function ProfileCard({
  name,
  title,
  bio,
  imageUrl,
  href,
}: ProfileCardProps) {
  return (
    <SpotlightCard
      className="group rounded-2xl border border-zinc-200/90 bg-white/95 shadow-sm hover:border-brand-accent/45 hover:shadow-[0_16px_44px_rgba(0,108,221,0.1)] dark:border-white/10 dark:bg-[#0d1527]/85 dark:hover:border-sky-400/35"
      spotlightColor="rgba(12, 168, 211, 0.14)"
      tilt={2.5}
    >
      <article className="flex flex-col gap-4 p-6 md:flex-row md:gap-5">
        <div className="shrink-0">
          {imageUrl ? (
            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-2 ring-zinc-200 transition-all duration-300 group-hover:ring-brand-accent/70 group-hover:shadow-[0_0_20px_rgba(72,216,255,0.35)] dark:ring-white/15 md:h-24 md:w-24">
              <Image
                src={imageUrl}
                alt={name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 80px, 96px"
              />
            </div>
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold uppercase tracking-wide text-zinc-500 ring-2 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700 md:h-24 md:w-24">
              Photo
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight md:text-xl">
              {href ? (
                <a
                  href={href}
                  className="underline-offset-4 transition-colors hover:text-brand hover:underline dark:hover:text-[#48d8ff]"
                >
                  {name}
                </a>
              ) : (
                name
              )}
            </h3>
            <p className="mt-0.5 font-mono text-xs font-medium uppercase tracking-wider text-brand-strong dark:text-brand-accent">
              {title}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-base">
            {bio}
          </p>
        </div>
      </article>
    </SpotlightCard>
  );
}
