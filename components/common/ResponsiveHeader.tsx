"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { ContactLink, SiteNavLink } from "@/components/chat/ContactLink";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const PULSE_MESSAGES = [
  "NEURAL MESH // PULSE SENT",
  "INFINITY CORE // RESONATING",
  "BEEP BOOP // ALL ROBOTS ONLINE",
  "OVERCLOCK // 128% FLUX",
  "AUTONOMOUS SWARM // SYNCED",
];

const SPARK_VECTORS = [
  { tx: "28px", ty: "-18px", color: "#48d8ff" },
  { tx: "36px", ty: "6px", color: "#006cdd" },
  { tx: "22px", ty: "22px", color: "#f28b74" },
  { tx: "-18px", ty: "-20px", color: "#48d8ff" },
  { tx: "-24px", ty: "16px", color: "#0ca8d3" },
  { tx: "4px", ty: "-26px", color: "#90f0ff" },
];

export function ResponsiveHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [pulseActive, setPulseActive] = useState(false);
  const pulseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileNavId = useId();
  const pathname = usePathname();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);

    if (pathname !== "/") {
      // Let Next.js Link navigate to homepage
      return;
    }

    e.preventDefault();

    // If scrolled down on the homepage, glide back to the top
    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Already at the top of the homepage: trigger interactive cybernetic pulse!
    const nextCount = pulseCount + 1;
    setPulseCount(nextCount);
    setPulseActive(true);

    window.dispatchEvent(
      new CustomEvent("ir:logo-pulse", { detail: { count: nextCount } }),
    );

    if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = setTimeout(() => {
      setPulseActive(false);
    }, 2600);
  };

  const pulseLabel =
    pulseCount > PULSE_MESSAGES.length
      ? `SINGULARITY READY [x${pulseCount}]`
      : PULSE_MESSAGES[(Math.max(1, pulseCount) - 1) % PULSE_MESSAGES.length];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#060a14]/85">
      <div className="container mx-auto flex h-16 items-stretch justify-between px-4 sm:px-6">
        <div className="relative flex h-full items-center">
          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Infinite Robots home"
            className={`group relative inline-flex shrink-0 items-center py-2 transition-transform duration-300 hover:opacity-90 active:scale-[0.98] ${
              pulseActive ? "ir-logo-jolt" : ""
            }`}
          >
            <Image
              src="/wordmark-dark.svg"
              alt="Infinite Robots"
              width={912}
              height={98}
              className="block h-5 w-auto sm:h-6 dark:hidden"
              priority
            />
            <Image
              src="/wordmark-white.svg"
              alt="Infinite Robots"
              width={912}
              height={98}
              className="hidden h-5 w-auto sm:h-6 dark:block"
              priority
            />

            {/* Radiating shockwave & sparks anchored near the blue underscore cursor */}
            {pulseCount > 0 && (
              <span
                key={pulseCount}
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 bottom-2 flex items-center justify-center"
              >
                <span className="ir-logo-shockwave h-5 w-5 rounded-full border-2 border-[#48d8ff]" />
                {SPARK_VECTORS.map((spark, idx) => (
                  <span
                    key={idx}
                    className="ir-logo-spark absolute h-1.5 w-1.5 rounded-full"
                    style={
                      {
                        backgroundColor: spark.color,
                        boxShadow: `0 0 8px ${spark.color}`,
                        "--spark-x": spark.tx,
                        "--spark-y": spark.ty,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </span>
            )}
          </Link>

          {/* Brief interactive HUD toast when triggered at top of homepage */}
          <div
            aria-live="polite"
            className={`pointer-events-none absolute left-0 top-[calc(100%+8px)] z-50 whitespace-nowrap rounded-lg border border-sky-400/40 bg-[#070d1c]/95 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-sky-200 shadow-[0_10px_30px_rgba(0,108,221,0.35)] backdrop-blur-md transition-all duration-300 ${
              pulseActive
                ? "translate-y-0 opacity-100"
                : "-translate-y-2 opacity-0"
            }`}
          >
            <span className="mr-1.5 text-[#48d8ff]">&gt;_</span>
            {pulseLabel}
          </div>
        </div>

        <nav className="hidden items-center gap-8 py-4 text-sm font-medium md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <SiteNavLink
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative py-1 font-display text-[15px] font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "text-zinc-950 dark:text-white"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-linear-to-r from-brand via-[#48d8ff] to-brand-accent transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </SiteNavLink>
            );
          })}
          <ContactLink className="ir-btn-sheen hidden rounded-full bg-linear-to-r from-brand to-brand-accent px-5 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,108,221,0.35)] ring-1 ring-sky-300/30 transition-all duration-300 hover:shadow-[0_0_28px_rgba(72,216,255,0.6)] lg:block">
            Get Started
          </ContactLink>
        </nav>

        <button
          type="button"
          className="my-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/80 text-zinc-800 transition-colors hover:border-brand-accent/50 hover:bg-brand/5 hover:text-zinc-950 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-sky-400/40 dark:hover:bg-sky-400/10 dark:hover:text-white md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls={mobileNavId}
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="h-5 w-5" focusable="false" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" focusable="false" />
          )}
        </button>
      </div>

      {/* Live luminous scroll progress bar */}
      <ScrollProgressBar />

      <div
        className={`absolute inset-x-0 top-full z-40 origin-top transform border-y border-zinc-200/80 bg-white/95 pb-6 pt-4 shadow-xl backdrop-blur-xl transition-all duration-200 ease-out dark:border-white/10 dark:bg-[#060a14]/95 dark:shadow-2xl md:hidden ${
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!mobileOpen}
        id={mobileNavId}
      >
        <div className="container mx-auto px-6">
          <nav className="flex flex-col items-end gap-4 text-right text-base font-medium">
            {NAV_ITEMS.map((item) => (
              <SiteNavLink
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`transition-colors ${
                  pathname === item.href
                    ? "text-brand-strong dark:text-[#48d8ff]"
                    : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
                }`}
                onClick={() => setMobileOpen(false)}
                tabIndex={mobileOpen ? 0 : -1}
                aria-hidden={!mobileOpen}
              >
                {item.label}
              </SiteNavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
