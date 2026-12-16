"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE_SECONDS,
  CONSENT_VERSION,
  VISITOR_COOKIE,
  getCookieValue,
  parseConsentValue,
  serializeConsentValue,
  type ConsentRecord,
} from "@/lib/consent";

function readConsentFromDocument(): ConsentRecord | null {
  if (typeof document === "undefined") return null;
  return parseConsentValue(getCookieValue(document.cookie, CONSENT_COOKIE));
}

export function CookieConsent() {
  const pathname = usePathname();
  const isControlRoom = pathname.startsWith("/control-room");
  const [bannerOpen, setBannerOpen] = React.useState(false);
  const [prefsOpen, setPrefsOpen] = React.useState(false);
  // The cookie is only available in the browser. Reading it in a lazy
  // initializer avoids a synchronous setState inside an effect, and nothing
  // cookie-dependent is rendered until the banner or dialog is opened.
  const [consent, setConsent] = React.useState<ConsentRecord | null>(() =>
    readConsentFromDocument(),
  );
  const [draftAnalytics, setDraftAnalytics] = React.useState(
    () => readConsentFromDocument()?.analytics ?? false,
  );
  const [dismissed, setDismissed] = React.useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem("kd-consent-dismissed") === "1";
    } catch {
      return false;
    }
  });

  React.useEffect(() => {
    // Old plain-string consent lacked an accurate description and timestamp;
    // v2 asks again instead of silently reusing it.
    try {
      localStorage.removeItem("kd-consent");
    } catch {
      // Storage may be blocked; the cookie remains the source of truth.
    }

    if (isControlRoom || consent) return;

    const timer = window.setTimeout(() => setBannerOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, [isControlRoom, consent]);

  const showBanner = bannerOpen && !isControlRoom && !consent && !dismissed;

  function dismissForNow() {
    try {
      sessionStorage.setItem("kd-consent-dismissed", "1");
    } catch {
      // Private browsing may block session storage; the banner still closes.
    }
    setDismissed(true);
    setBannerOpen(false);
  }

  React.useEffect(() => {
    function openPreferences() {
      const current = readConsentFromDocument();
      setConsent(current);
      setDraftAnalytics(current?.analytics ?? false);
      setBannerOpen(false);
      setPrefsOpen(true);
    }

    window.addEventListener("kd-open-consent", openPreferences);
    return () => window.removeEventListener("kd-open-consent", openPreferences);
  }, []);

  async function persist(analytics: boolean) {
    const value = serializeConsentValue(analytics);
    const secure = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${CONSENT_MAX_AGE_SECONDS}; samesite=lax${secure}`;
    if (!analytics) {
      // Best-effort fallback; the server route expires the HttpOnly kd_vid too.
      document.cookie = `${VISITOR_COOKIE}=; path=/; max-age=0; samesite=lax${secure}`;
    }

    try {
      await fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analytics }),
      });
    } catch {
      // The local cookie was already written; the server will enforce the same value.
    }

    const next =
      readConsentFromDocument() ??
      parseConsentValue(value) ?? {
        version: CONSENT_VERSION,
        analytics,
        decidedAt: new Date().toISOString(),
      };

    setConsent(next);
    setDraftAnalytics(next.analytics);
    setBannerOpen(false);
    setPrefsOpen(false);
    window.dispatchEvent(new CustomEvent("kd-consent-change", { detail: { analytics: next.analytics } }));
  }

  if (isControlRoom) return null;

  return (
    <>
      {showBanner && (
        <div
          role="region"
          aria-label="Analytics cookie choice"
          className="fixed bottom-4 left-4 z-40 w-[calc(100%-2rem)] max-w-md animate-in slide-in-from-bottom-4 fade-in duration-500"
        >
          <div className="rounded-2xl border border-border bg-card p-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Cookie className="size-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">Your choice on analytics</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  I&apos;d like to use one first-party analytics cookie (<code>kd_vid</code>) to
                  count visits and see which pages are useful: page path, referrer, approximate
                  country, device/browser and a random ID. No ads or cross-site tracking, and
                  analytics stays off until you accept. Read the{" "}
                  <Link
                    href="/cookies"
                    className="font-medium text-brand underline underline-offset-2 hover:text-brand/80"
                  >
                    Cookie Policy
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-brand underline underline-offset-2 hover:text-brand/80"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => void persist(true)} className="h-9 text-xs">
                    Accept analytics
                  </Button>
                  <Button size="sm" onClick={() => void persist(false)} className="h-9 text-xs">
                    Reject analytics
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setPrefsOpen(true);
                      setBannerOpen(false);
                    }}
                    className="inline-flex h-9 items-center rounded-full px-3 text-xs font-medium text-brand underline underline-offset-2 transition-colors hover:text-brand/80"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={dismissForNow}
                    className="inline-flex h-9 items-center rounded-full px-3 text-xs font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
                  >
                    Not now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Dialog open={prefsOpen} onOpenChange={setPrefsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Cookie settings</DialogTitle>
            <DialogDescription>
              Choose whether this site may use optional analytics. Your choice is stored in the{" "}
              <code>kd_consent</code> cookie for 180 days.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-background/60 p-3">
              <p className="text-xs font-semibold">Strictly necessary</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                Always active. This stores your consent choice and, only in the owner&apos;s
                control room, keeps the admin session secure. No advertising or cross-site
                tracking is used.
              </p>
            </div>

            <label
              htmlFor="analytics-consent"
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-background/60 p-3"
            >
              <input
                id="analytics-consent"
                type="checkbox"
                checked={draftAnalytics}
                onChange={(event) => setDraftAnalytics(event.target.checked)}
                className="mt-0.5 size-4 shrink-0 rounded border border-input accent-[var(--aqua)]"
              />
              <span>
                <span className="block text-xs font-semibold">Analytics (optional)</span>
                <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
                  One first-party cookie (<code>kd_vid</code>) and visit records with path,
                  referrer, approximate country, device/browser/OS and timestamp. Turning this
                  off removes <code>kd_vid</code> and stops new analytics requests.
                </span>
              </span>
            </label>

            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {consent
                ? `Current choice: analytics ${consent.analytics ? "on" : "off"} (saved ${new Date(
                    consent.decidedAt,
                  ).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}).`
                : "No choice saved yet."}{" "}
              See the{" "}
              <Link
                href="/cookies"
                className="font-medium text-brand underline underline-offset-2 hover:text-brand/80"
                onClick={() => setPrefsOpen(false)}
              >
                Cookie Policy
              </Link>{" "}
              for details.
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setPrefsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => void persist(draftAnalytics)}>Save preferences</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
