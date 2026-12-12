"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { useChatContext } from "@/components/chat/ChatContext";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function ResponsiveHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileNavId = useId();
  const pathname = usePathname();
  const { toggleChat, hasNotification, isOpen, closeChat } = useChatContext();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060a14]/85 backdrop-blur-xl transition-colors">
      <div className="container mx-auto flex h-16 items-stretch justify-between pl-3 pr-6">
        <div className="flex h-full items-center gap-1">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleChat();
              setMobileOpen(false);
            }}
            className="relative inline-flex shrink-0 cursor-pointer items-center transition-all duration-300 hover:opacity-90 focus:outline-none focus:ring-0 active:outline-none"
            style={{ outline: "none" }}
            onMouseDown={(e) => e.preventDefault()}
            aria-label="Open chat"
          >
            <Image
              src="/logo-header.png"
              alt="Infinite Robots logo - click to chat"
              width={1001}
              height={164}
              sizes="(max-width: 640px) 200px, 280px"
              className="h-9 w-auto sm:h-10 md:h-11"
              priority
            />
            {hasNotification && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 ring-2 ring-[#060a14]">
                <span className="h-2 w-2 rounded-full bg-white"></span>
              </span>
            )}
          </button>
          {/* Close chat button - only show when chat is open */}
          {isOpen && (
            <button
              onClick={(e) => {
                e.preventDefault();
                closeChat();
                setMobileOpen(false);
              }}
              className="ml-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-white/80 transition-all hover:bg-white/20 hover:text-white active:scale-95"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="hidden items-center gap-8 py-4 text-sm font-medium text-zinc-200 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1 font-display text-[15px] font-semibold tracking-wide transition-colors ${
                  isActive ? "text-white" : "text-zinc-300 hover:text-white"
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
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ir-btn-sheen hidden rounded-full bg-linear-to-r from-brand to-brand-accent px-5 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(0,108,221,0.4)] ring-1 ring-sky-300/30 transition-all duration-300 hover:shadow-[0_0_28px_rgba(72,216,255,0.6)] lg:block"
          >
            Get Started
          </Link>
        </nav>

        <button
          type="button"
          className="my-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-100 transition-colors hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-white md:hidden"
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
        className={`absolute inset-x-0 top-full z-40 origin-top transform border-y border-white/10 bg-[#060a14]/95 pb-6 pt-4 shadow-2xl backdrop-blur-xl transition-all duration-200 ease-out md:hidden ${
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        aria-hidden={!mobileOpen}
        id={mobileNavId}
      >
        <div className="container mx-auto px-6">
          <nav className="flex flex-col items-end gap-4 text-right text-base font-medium text-zinc-100">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  pathname === item.href
                    ? "text-[#48d8ff]"
                    : "text-zinc-200 hover:text-white"
                }`}
                onClick={() => setMobileOpen(false)}
                tabIndex={mobileOpen ? 0 : -1}
                aria-hidden={!mobileOpen}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
