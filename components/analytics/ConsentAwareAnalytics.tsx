"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

type ConsentAwareAnalyticsProps = {
  microsoftClarityId?: string;
};

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

const INTERACTION_EVENTS = [
  "pointerdown",
  "keydown",
  "scroll",
  "touchstart",
  "wheel",
] as const;

export function ConsentAwareAnalytics({
  microsoftClarityId,
}: ConsentAwareAnalyticsProps) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    let triggered = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;

    const trigger = () => {
      if (triggered) return;
      triggered = true;
      cleanupListeners();
      // The first interaction is usually a scroll. Wait for a quiet moment, so the recorder never starts up under a swipe.
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setShouldLoad(true), { timeout: 3000 });
      } else {
        fallbackTimer = setTimeout(() => setShouldLoad(true), 1500);
      }
    };

    const cleanupListeners = () => {
      for (const evt of INTERACTION_EVENTS) {
        window.removeEventListener(evt, trigger);
      }
      if (fallbackTimer !== undefined) clearTimeout(fallbackTimer);
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };

    const arm = () => {
      for (const evt of INTERACTION_EVENTS) {
        window.addEventListener(evt, trigger, { once: true, passive: true });
      }
      // Fallback after 8s post-load idle so analytics stays outside initial TBT window
      fallbackTimer = setTimeout(() => {
        if ("requestIdleCallback" in window) {
          idleId = window.requestIdleCallback(trigger, { timeout: 2000 });
        } else {
          trigger();
        }
      }, 8000);
    };

    if (document.readyState === "complete") {
      arm();
      return cleanupListeners;
    }

    window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      cleanupListeners();
    };
  }, []);

  if (!shouldLoad || !microsoftClarityId) return null;

  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${microsoftClarityId}");
        `,
      }}
    />
  );
}
