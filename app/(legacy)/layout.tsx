import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "../globals.css";
import { masterConfig } from "@/config/master";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { ConsentAwareAnalytics } from "@/components/analytics/ConsentAwareAnalytics";
import { Agentation } from "agentation";

import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { PerformanceEnhancements } from "@/components/ui/PerformanceEnhancements";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(masterConfig.metadata.baseUrl),
  title: masterConfig.metadata.title,
  description: masterConfig.metadata.description,
  keywords: masterConfig.metadata.keywords,
  authors: masterConfig.metadata.authors,
  creator: masterConfig.metadata.creator,
  manifest: "/favicon/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-96x96.png", type: "image/png", sizes: "96x96" },
    ],
    shortcut: [{ url: "/favicon/favicon.ico" }],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "BrandBase",
    statusBarStyle: "default",
  },
  openGraph: {
    ...masterConfig.metadata.openGraph,
    title: masterConfig.metadata.title,
    description: masterConfig.metadata.description,
  },
  twitter: {
    ...masterConfig.metadata.twitter,
    title: masterConfig.metadata.title,
    description: masterConfig.metadata.description,
    images: masterConfig.metadata.openGraph.images?.[0]?.url,
  },
  alternates: {
    canonical: masterConfig.metadata.baseUrl,
  },
};

export const viewport: Viewport = {
  themeColor: masterConfig.colors.background,
  colorScheme: "light",
};

// Arriving from the new homepage: its shutter came down before this full page load, so this
// page opens with the same shutter rolling up. A pseudo-element on <html> carries it, so no
// node is added to the tree React hydrates. Skipped under reduced motion.
const curtainIn = `(function(){try{var t=+sessionStorage.getItem('bb-curtain');sessionStorage.removeItem('bb-curtain');if(!t||Date.now()-t>10000||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement,s=document.createElement('style');s.textContent="html[data-curtain]::after{content:'';position:fixed;inset:0;z-index:2147483647;pointer-events:none;background:repeating-linear-gradient(to bottom,transparent 0 30px,rgb(255 255 255/.05) 30px 31px,rgb(0 0 0/.3) 31px 33px),#12132b;box-shadow:inset 0 -.9rem 0 #0b0c1f;animation:bb-curtain-up .7s cubic-bezier(.87,0,.13,1) .02s both}@keyframes bb-curtain-up{to{translate:0 -100%}}";document.head.appendChild(s);d.setAttribute('data-curtain','');setTimeout(function(){d.removeAttribute('data-curtain');s.remove()},1000)}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${ibmPlexSans.variable} font-sans antialiased bg-paper text-ink w-full`}
        style={
          {
            "--pattern-opacity": String(masterConfig.ui.pattern.opacity),
            "--pattern-size": `${masterConfig.ui.pattern.sizePx}px`,
            "--pattern-drift-duration": `${masterConfig.ui.pattern.drift.durationSeconds}s`,
            "--pattern-drift-x": `${masterConfig.ui.pattern.drift.shiftXPx}px`,
            "--pattern-drift-y": `${masterConfig.ui.pattern.drift.shiftYPx}px`,
            "--truststrip-duration": `${masterConfig.ui.motion.trustStrip.durationSeconds}s`,
            "--mi-easing": masterConfig.ui.microInteractions.easing,
            "--mi-duration-fast": `${masterConfig.ui.microInteractions.durationFastMs}ms`,
            "--mi-duration-base": `${masterConfig.ui.microInteractions.durationBaseMs}ms`,
            "--mi-duration-slow": `${masterConfig.ui.microInteractions.durationSlowMs}ms`,
            "--mi-card-hover-lift": `${masterConfig.ui.microInteractions.cardHoverLiftPx}px`,
            "--mi-button-lift": `${masterConfig.ui.microInteractions.buttonLiftPx}px`,
            "--mi-button-press-scale": String(masterConfig.ui.microInteractions.buttonPressScale),
            "--mi-link-slide": `${masterConfig.ui.microInteractions.linkSlidePx}px`,
            "--mi-faq-slide": `${masterConfig.ui.microInteractions.faqSlidePx}px`,
            "--mi-list-slide": `${masterConfig.ui.microInteractions.listSlidePx}px`,
            "--mi-card-icon-scale": String(masterConfig.ui.microInteractions.cardIconScale),
            "--process-connector-dot-color": masterConfig.ui.processConnector.dotColor,
            "--process-connector-dot-size": `${masterConfig.ui.processConnector.dotSizePx}px`,
            "--process-connector-dot-opacity-min": String(masterConfig.ui.processConnector.dotOpacityMin),
            "--process-connector-dot-opacity-max": String(masterConfig.ui.processConnector.dotOpacityMax),
            "--process-connector-duration": `${masterConfig.ui.processConnector.durationMs}ms`,
            "--process-connector-delay-2": `${masterConfig.ui.processConnector.staggerMs}ms`,
            "--process-connector-delay-3": `${masterConfig.ui.processConnector.staggerMs * 2}ms`,
            "--color-paper": masterConfig.colors.background,
            "--color-primary": masterConfig.colors.primary,
            "--color-grid": masterConfig.colors.grid,
            "--color-ink": masterConfig.colors.secondary,
            "--color-ink-muted": masterConfig.colors.muted,
            "--cursor-hover": `url("data:image/svg+xml,${encodeURIComponent(
              `<svg xmlns='http://www.w3.org/2000/svg' width='${masterConfig.ui.cursor.size}' height='${masterConfig.ui.cursor.size}' viewBox='0 0 ${masterConfig.ui.cursor.size} ${masterConfig.ui.cursor.size}'><circle cx='${masterConfig.ui.cursor.size / 2}' cy='${masterConfig.ui.cursor.size / 2}' r='${masterConfig.ui.cursor.radius}' fill='none' stroke='${masterConfig.ui.cursor.color}' stroke-width='${masterConfig.ui.cursor.strokeWidth}'/></svg>`
            )}") ${masterConfig.ui.cursor.size / 2} ${masterConfig.ui.cursor.size / 2}, pointer`,
          } as React.CSSProperties
        }
      >
        <script dangerouslySetInnerHTML={{ __html: curtainIn }} />
        {/* Pre-flight connection signals for 3rd party origins */}
        <link rel="alternate" hrefLang="en-IN" href="https://brandbase.in/" />
        <link rel="dns-prefetch" href="https://app.cal.com" />
        <link rel="preconnect" href="https://static.cloudflareinsights.com" crossOrigin="anonymous" />
        {/* Analytics preconnect - establishes early connection without blocking */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.clarity.ms" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
        {/* Preload critical fonts to break the CSS→font discovery chain. Preloading the main title font and the highlighted italic word font used in the above-the-fold hero. */}
        <link rel="preload" href="/fonts/Redaction-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Redaction_20-Italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <JsonLd />
      <BreadcrumbSchema />
        <ConsentAwareAnalytics
          googleAnalyticsId={masterConfig.analytics?.googleAnalyticsId}
          microsoftClarityId={masterConfig.analytics?.microsoftClarityId}
        />
        <PerformanceEnhancements
          enableSmoothScroll={masterConfig.ui.motion.smoothScroll}
          enableMicroInteractions={masterConfig.ui.microInteractions.enabled}
          enableScrollProgress={masterConfig.ui.motion.scrollProgress}
        />
        {masterConfig.ui.pattern.enabled ? (
          <div
            aria-hidden
            className={masterConfig.ui.pattern.drift.enabled ? "pattern-overlay pattern-overlay--animated" : "pattern-overlay"}
          />
        ) : null}
        <div className="min-h-screen min-h-[100svh] flex flex-col relative z-10 w-full overflow-x-clip">
          <Navbar />
          {/* Spacer to compensate for fixed navbar height (h-16 = 64px) */}
          <div className="h-16 shrink-0" aria-hidden="true" />
          {children}
          <Footer />
        </div>
        <CookieConsent />
        <WhatsAppButton phoneNumber="9939146979" />
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
