"use client";

import { usePathname, useRouter } from "next/navigation";
import { Moon, Sun } from "lucide-react";

import { SiteNavLink } from "@/components/chat/ContactLink";
import {
  CONTACT_CHAT_HREF,
  CONTACT_PATH,
  focusContactChatInput,
  scrollToContactChat,
} from "@/lib/contact-chat";

import { RobotMascot } from "./RobotMascot";
import { useTheme } from "./ThemeProvider";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function ThemeToggle() {
  const { isReady, theme, toggleTheme } = useTheme();

  const Icon = theme === "dark" ? Sun : Moon;
  const toggleLabel =
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <div className="flex flex-col items-center gap-2 text-sm text-zinc-200 dark:text-zinc-300">
      <button
        type="button"
        suppressHydrationWarning
        className={`group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-medium transition-colors hover:border-white/25 hover:bg-white/10 cursor-pointer dark:border-zinc-700 dark:bg-zinc-800/60 dark:hover:border-zinc-500 dark:hover:bg-zinc-700/80${!isReady ? " pointer-events-none cursor-not-allowed opacity-60" : ""}`}
        onClick={() => {
          if (isReady) {
            toggleTheme();
          }
        }}
        aria-label={toggleLabel}
        aria-pressed={theme === "dark"}
        aria-disabled={!isReady}
        tabIndex={!isReady ? -1 : undefined}
      >
        <Icon
          aria-hidden="true"
          className="h-4 w-4 text-white transition group-hover:rotate-12 dark:text-zinc-100"
        />
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white dark:text-zinc-100">
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </span>
      </button>
    </div>
  );
}

export function SiteFooter() {
  const router = useRouter();
  const pathname = usePathname();

  const handleMascotActivate = () => {
    if (pathname === CONTACT_PATH && scrollToContactChat("smooth")) {
      focusContactChatInput();
    } else {
      router.push(CONTACT_CHAT_HREF);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060a14] pt-10 pb-16 text-zinc-300 transition-colors duration-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-56 w-[480px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl"
      />
      <div className="container relative mx-auto flex flex-col items-center gap-10 px-6">
        <RobotMascot onActivate={handleMascotActivate} />

        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-4 text-sm font-medium text-zinc-200 sm:gap-x-10 dark:text-zinc-300">
          {footerLinks.map((link) => (
            <SiteNavLink
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-[#48d8ff] dark:hover:text-[#48d8ff]"
            >
              {link.label}
            </SiteNavLink>
          ))}
        </nav>

        <ThemeToggle />

        <p className="text-xs text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} Infinite Robots, LLC
        </p>
      </div>
    </footer>
  );
}
