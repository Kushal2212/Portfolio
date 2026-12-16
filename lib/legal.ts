/**
 * Shared metadata for the site's legal and transparency pages. Keeping the
 * links and dates in one place stops pages, footer and sitemap drifting apart.
 */
export const LEGAL_LAST_UPDATED = "16 December 2026";
export const LEGAL_LAST_UPDATED_ISO = "2026-12-16";
export const LEGAL_VERSION = "2.0";

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Credits & Licences", href: "/credits" },
] as const;
