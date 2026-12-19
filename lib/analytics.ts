import { siteUrl } from "@/lib/utils";

/** Hostnames that are never production traffic (local dev, LAN, previews). */
const NON_PRODUCTION_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1", "[::1]"]);
const CANONICAL_WWW = "www.kushal-dahal.com.np";
const CANONICAL_APEX = "kushal-dahal.com.np";

/**
 * True only on the production hostname. Keeps a developer's own `next dev` /
 * `next start` sessions, LAN visits and Vercel preview deployments out of the
 * visitor analytics. Shared by the browser tracker and the API routes.
 */
export function isAnalyticsHost(hostname: string) {
  if (process.env.NODE_ENV !== "production") return false;

  const host = hostname.trim().toLowerCase().replace(/\.$/, "");
  if (!host || NON_PRODUCTION_HOSTS.has(host) || host.endsWith(".local") || host.endsWith(".vercel.app")) {
    return false;
  }

  try {
    const canonical = new URL(siteUrl()).hostname.toLowerCase();
    if (host === canonical) return true;
    // Vercel redirects the bare domain to www; accept both HTTP host headers.
    return canonical === CANONICAL_WWW && host === CANONICAL_APEX;
  } catch {
    return false;
  }
}

export function isTrackableHost(hostHeader: string | null | undefined) {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return false;
  if (!hostHeader) return false;

  let host = hostHeader.trim().toLowerCase();
  if (host.startsWith("[")) {
    const end = host.indexOf("]");
    host = end === -1 ? host : host.slice(0, end + 1);
  } else {
    host = host.split(":")[0];
  }
  return isAnalyticsHost(host);
}

export function parseUserAgent(ua: string) {
  const android = /Android/i.test(ua);
  const tablet =
    /iPad|Tablet|PlayBook|Silk|Nexus (?:7|9|10)|SM-T\d|SM-X\d|Lenovo TAB|Tab\d/i.test(ua) ||
    (android && !/Mobile/i.test(ua));
  const mobile = !tablet && /Mobi|iPhone|iPod|Windows Phone/i.test(ua);
  const device = tablet ? "Tablet" : mobile ? "Mobile" : "Desktop";

  let browser = "Other";
  if (/Edg(?:e|A|iOS)?\//i.test(ua)) browser = "Edge";
  else if (/OPR\/|Opera|OPiOS\//i.test(ua)) browser = "Opera";
  else if (/SamsungBrowser\//i.test(ua)) browser = "Samsung Internet";
  else if (/CriOS\//i.test(ua)) browser = "Chrome";
  else if (/FxiOS\//i.test(ua)) browser = "Firefox";
  else if (/Firefox\//i.test(ua) && !/Seamonkey/i.test(ua)) browser = "Firefox";
  else if (/Chrome\/|Chromium\//i.test(ua)) browser = "Chrome";
  else if (/Safari\//i.test(ua)) browser = "Safari";

  let os = "Other";
  if (/Windows Phone/i.test(ua)) os = "Windows Phone";
  else if (/Windows/i.test(ua)) os = "Windows";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/CrOS/i.test(ua)) os = "ChromeOS";
  else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  return { device, browser, os };
}

export function isBot(ua: string) {
  return (
    /bot|crawler|spider|crawling|headless|lighthouse|pingdom|uptime|monitoring|preview|facebookexternalhit|slackbot|discordbot|whatsapp/i.test(
      ua,
    ) ||
    /curl\/|wget\/|python-requests|python-urllib|aiohttp|httpx|axios|node-fetch|undici|go-http-client|okhttp|java\/|postman|insomnia|libwww|scrapy|phantomjs|selenium|webdriver|puppeteer|playwright/i.test(
      ua,
    ) ||
    ua.trim() === ""
  );
}

export function normalizeReferrer(referrer: string | null, selfHost?: string) {
  if (!referrer) return "Direct";
  try {
    const url = new URL(referrer);
    if (selfHost && url.host === selfHost) return "Internal";
    return url.hostname.replace(/^www\./, "");
  } catch {
    return "Direct";
  }
}

export function summarizeVisits(visits: { path: string; referrer: string | null; country: string | null; device: string | null; browser: string | null; os: string | null; visitorId: string }[]) {
  const total = visits.length;
  const unique = new Set(visits.map((v) => v.visitorId)).size;

  const count = (key: keyof (typeof visits)[number], { skipUnknown = false } = {}) => {
    const map = new Map<string, number>();
    for (const v of visits) {
      const raw = (v[key] as string | null | undefined)?.trim();
      if (!raw && skipUnknown) continue;
      const value = raw || "Unknown";
      map.set(value, (map.get(value) ?? 0) + 1);
    }
    return [...map.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  };

  return {
    total,
    unique,
    pages: count("path"),
    referrers: count("referrer"),
    // Missing geo headers should not be reported as a country named "Unknown".
    countries: count("country", { skipUnknown: true }),
    devices: count("device"),
    browsers: count("browser"),
    systems: count("os"),
  };
}
