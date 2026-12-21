import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ResponsiveHeader } from "@/components/common/ResponsiveHeader";
import { SiteFooter } from "@/components/common/SiteFooter";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Nunito_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const themeInitScript = `(function () { try { var storageKey = "ir-theme"; var className = "dark"; var root = document.documentElement; var stored = window.localStorage.getItem(storageKey); var theme = stored === "light" || stored === "dark" ? stored : "dark"; root.classList.toggle(className, theme === "dark"); root.dataset.theme = theme; root.style.colorScheme = theme; } catch (error) {} })();`;

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infinite-robots.com"),
  title: {
    default: "Infinite Robots | AI Power. Human Expertise.",
    template: "%s | Infinite Robots",
  },
  description:
    "Infinite Robots is a senior engineering team that helps businesses integrate AI: production AI agents, harness engineering, AI integrations and MCP, and AEO for fintech, real estate, semiconductors, and more.",
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Infinite Robots | AI Power. Human Expertise.",
    description:
      "A senior engineering team building production AI agents, the harnesses that keep them reliable, and the integrations that put them to work.",
    url: "https://infinite-robots.com",
    siteName: "Infinite Robots",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Infinite Robots | AI Power. Human Expertise.",
    description:
      "A senior engineering team building production AI agents, the harnesses that keep them reliable, and the integrations that put them to work.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${nunitoSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "Infinite Robots",
                  url: "https://infinite-robots.com",
                  logo: "https://infinite-robots.com/favicon.svg",
                  description:
                    "A senior engineering team building production AI agents, the harnesses that keep them reliable, and the integrations that put them to work.",
                  knowsAbout: [
                    "Agentic AI development",
                    "Harness engineering",
                    "AI evaluations",
                    "Model Context Protocol (MCP)",
                    "Retrieval-augmented generation",
                    "Agent engine optimization (AEO)",
                    "AI-native software engineering",
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "sales",
                    url: "https://infinite-robots.com/contact",
                  },
                },
                {
                  "@type": "WebSite",
                  name: "Infinite Robots",
                  url: "https://infinite-robots.com",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-white font-sans text-zinc-900 antialiased selection:bg-brand-accent/30 selection:text-brand-strong transition-colors duration-300 dark:bg-[#070b14] dark:text-zinc-100 dark:selection:text-sky-200">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <ResponsiveHeader />
            <div className="flex-1">{children}</div>
            <Analytics />
            <SpeedInsights />
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
