/**
 * Consent is stored in a first-party, readable cookie so both the browser and
 * the server can enforce the same decision. Format: `v2.a.<epochMs>` (analytics
 * allowed) or `v2.e.<epochMs>` (essential only). Older plain-string values are
 * intentionally treated as invalid so visitors are asked again under v2.
 */
export const CONSENT_COOKIE = "kd_consent";
export const VISITOR_COOKIE = "kd_vid";
export const CONSENT_VERSION = 2;
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days
export const CONSENT_MAX_AGE_MS = CONSENT_MAX_AGE_SECONDS * 1000;

export type ConsentRecord = {
  version: number;
  analytics: boolean;
  decidedAt: string;
};

export function parseConsentValue(value: string | null | undefined): ConsentRecord | null {
  if (!value) return null;
  const [version, choice, timestamp] = value.split(".");
  if (version !== `v${CONSENT_VERSION}`) return null;
  if (choice !== "a" && choice !== "e") return null;
  const timestampMs = Number(timestamp);
  if (!Number.isFinite(timestampMs) || timestampMs <= 0) return null;
  if (Date.now() - timestampMs > CONSENT_MAX_AGE_MS) return null;
  const date = new Date(timestampMs);
  if (Number.isNaN(date.getTime())) return null;
  return {
    version: CONSENT_VERSION,
    analytics: choice === "a",
    decidedAt: date.toISOString(),
  };
}

export function serializeConsentValue(analytics: boolean, now = Date.now()) {
  return `v${CONSENT_VERSION}.${analytics ? "a" : "e"}.${now}`;
}

export function getCookieValue(
  cookieHeader: string | null | undefined,
  name: string,
): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1) continue;
    if (part.slice(0, separator).trim() === name) {
      const raw = part.slice(separator + 1).trim();
      try {
        return decodeURIComponent(raw);
      } catch {
        return raw;
      }
    }
  }
  return null;
}

export function hasAnalyticsConsent(cookieHeader: string | null | undefined) {
  return parseConsentValue(getCookieValue(cookieHeader, CONSENT_COOKIE))?.analytics === true;
}
