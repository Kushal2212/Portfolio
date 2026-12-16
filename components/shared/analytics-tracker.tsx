"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { CONSENT_COOKIE, getCookieValue, parseConsentValue } from "@/lib/consent";

function hasConsent() {
  if (typeof document === "undefined") return false;
  return parseConsentValue(getCookieValue(document.cookie, CONSENT_COOKIE))?.analytics === true;
}

export function AnalyticsTracker() {
  const pathname = usePathname();

  React.useEffect(() => {
    let cancelled = false;
    const skip = pathname.startsWith("/control-room") || pathname.startsWith("/api");

    async function track() {
      if (cancelled || skip || !hasConsent()) return;
      const key = `kd-view:${pathname}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");

      try {
        await fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: pathname, referrer: document.referrer }),
          keepalive: true,
        });
      } catch {
        // Analytics should never break the page.
      }
    }

    if (!skip) void track();

    const onConsent = () => {
      if (cancelled || skip) return;
      sessionStorage.removeItem(`kd-view:${pathname}`);
      void track();
    };
    window.addEventListener("kd-consent-change", onConsent);
    return () => {
      cancelled = true;
      window.removeEventListener("kd-consent-change", onConsent);
    };
  }, [pathname]);

  return null;
}

export function ViewTracker({ slug }: { slug: string }) {
  React.useEffect(() => {
    const key = `kd-post-view:${slug}`;

    function track() {
      if (!hasConsent()) return;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      fetch("/api/posts/view", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
        keepalive: true,
      }).catch(() => {});
    }

    void track();

    const onConsent = () => {
      sessionStorage.removeItem(key);
      void track();
    };
    window.addEventListener("kd-consent-change", onConsent);
    return () => window.removeEventListener("kd-consent-change", onConsent);
  }, [slug]);

  return null;
}
