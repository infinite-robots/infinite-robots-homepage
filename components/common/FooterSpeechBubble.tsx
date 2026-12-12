import { ReactNode } from "react";

type FooterSpeechBubbleProps = {
  message: ReactNode;
  className?: string;
};

export function FooterSpeechBubble({
  message,
  className,
}: FooterSpeechBubbleProps) {
  const sectionClasses = ["relative", "z-20", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={sectionClasses}>
      <div className="container mx-auto flex justify-center px-6">
        <div className="relative -mt-6 translate-y-1/2">
          <div className="rounded-2xl border border-zinc-200/90 bg-white/95 px-6 py-5 text-center shadow-[0_14px_38px_rgba(6,10,20,0.12)] backdrop-blur-md dark:border-sky-400/25 dark:bg-[#0d1629]/95 dark:shadow-[0_14px_40px_rgba(0,0,0,0.6)]">
            <p className="flex items-center justify-center gap-2 font-mono text-sm font-semibold text-zinc-800 dark:text-sky-100 sm:text-base">
              <span aria-hidden="true" className="text-brand-accent">
                &gt;_
              </span>
              <span>{message}</span>
            </p>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -bottom-2.5 h-5 w-5 -translate-x-1/2 rotate-45 border-b border-r border-zinc-200/90 bg-white dark:border-sky-400/25 dark:bg-[#0d1629]"
          />
        </div>
      </div>
    </section>
  );
}
