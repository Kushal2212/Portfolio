import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string, opts?: Intl.DateTimeFormatOptions) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...opts,
  }).format(d);
}

export function formatDateTime(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

export function timeAgo(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function readingTime(markdown: string) {
  const words = markdown.replace(/```[\s\S]*?```/g, "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

/**
 * Vercel redirects the bare domain to the www host. Normalise the configured
 * origin so canonical tags, the sitemap, RSS and Open Graph URLs always use
 * the host that actually serves the page (no redirect hops for crawlers).
 */
const CANONICAL_HOST_ALIASES: Record<string, string> = {
  "kushal-dahal.com.np": "www.kushal-dahal.com.np",
};

function normalizeCanonicalUrl(url: URL) {
  const canonicalHost = CANONICAL_HOST_ALIASES[url.hostname.toLowerCase()];
  if (!canonicalHost) return url;
  url.protocol = "https:";
  url.hostname = canonicalHost;
  url.port = "";
  return url;
}

export function siteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").trim();
  try {
    return normalizeCanonicalUrl(new URL(raw)).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export function absoluteUrl(path = "") {
  if (/^https?:\/\//i.test(path)) {
    try {
      return normalizeCanonicalUrl(new URL(path)).toString();
    } catch {
      return path;
    }
  }
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Deterministic number from a string — used for generated cover art. */
export function hashString(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function truncate(str: string, length = 160) {
  if (str.length <= length) return str;
  return `${str.slice(0, length).trimEnd()}…`;
}

export function parseSocials(json?: string | null) {
  if (!json) return [];
  try {
    const parsed = JSON.parse(json);
    if (Array.isArray(parsed)) return parsed as { label: string; href: string }[];
    return [];
  } catch {
    return [];
  }
}

export type Certification = { name: string; issuer: string; year: string };

export function parseCertifications(json?: string | null): Certification[] {
  if (!json) return [];
  try {
    const parsed: unknown = JSON.parse(json);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
      .map((item) => ({
        name: typeof item.name === "string" ? item.name.trim() : "",
        issuer: typeof item.issuer === "string" ? item.issuer.trim() : "",
        year: typeof item.year === "string" ? item.year.trim() : "",
      }))
      .filter((item) => item.name.length > 0)
      .slice(0, 12);
  } catch {
    return [];
  }
}
