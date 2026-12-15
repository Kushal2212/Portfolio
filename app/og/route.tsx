import { ImageResponse } from "next/og";
import { getSettings } from "@/lib/settings";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Matches the site tokens in app/globals.css: deep ocean ground, ice-blue
// secondary, aqua accent.
const palette = {
  deep: "#06141c",
  ink: "#08293a",
  ocean: "#0a3a52",
  ice: "#e8f4fa",
  iceBlue: "#7fd3ea",
  muted: "#9fc2d4",
  aqua: "#2fd3a0",
  aquaInk: "#06281d",
};

/** Canonical host without the www prefix, used for the footer wordmark. */
function siteHost() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) return "kushal-dahal.com.np";
  try {
    return new URL(raw).host.replace(/^www\./, "");
  } catch {
    return "kushal-dahal.com.np";
  }
}

export async function GET(request: Request) {
  const settings = await getSettings();
  const requestedTitle = new URL(request.url).searchParams
    .get("title")
    ?.replace(/\s+/g, " ")
    .trim()
    .slice(0, 64);

  const heading = requestedTitle || settings.fullName;
  const headingSize = requestedTitle
    ? requestedTitle.length > 40
      ? 54
      : requestedTitle.length > 24
        ? 66
        : 80
    : 112;

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "58px 72px",
          background: `linear-gradient(150deg, ${palette.deep} 0%, ${palette.ink} 52%, ${palette.ocean} 100%)`,
          color: palette.ice,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -230,
            right: -130,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(47,211,160,0.22) 0%, rgba(47,211,160,0) 68%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -270,
            left: -170,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(127,211,234,0.18) 0%, rgba(127,211,234,0) 70%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 9999,
              background: palette.aqua,
              color: palette.aquaInk,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            ✳
          </div>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: "-0.02em" }}>
            kushal<span style={{ color: palette.muted }}>.dahal</span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 14,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: palette.iceBlue,
            }}
          >
            {`portfolio · ${new Date().getFullYear()}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 15,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: palette.aqua,
            }}
          >
            {requestedTitle ? settings.fullName : settings.title}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: headingSize,
              lineHeight: requestedTitle ? 1.06 : 0.95,
              letterSpacing: requestedTitle ? "-0.04em" : "-0.06em",
              fontWeight: 700,
              maxWidth: 1010,
            }}
          >
            <span>{heading}</span>
            <div
              style={{
                width: requestedTitle ? 12 : 15,
                height: requestedTitle ? 12 : 15,
                borderRadius: 9999,
                background: palette.aqua,
                marginLeft: 18,
              }}
            />
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.35,
              color: palette.muted,
              maxWidth: 900,
            }}
          >
            {requestedTitle
              ? settings.title
              : "Websites, web apps and AI tools — built in Nepal, shipped worldwide."}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(127,211,234,0.22)",
            paddingTop: 24,
            fontSize: 17,
            color: palette.muted,
          }}
        >
          <span>{settings.hometown} · Nepal</span>
          <span style={{ color: palette.iceBlue }}>{siteHost()}</span>
        </div>
      </div>
    ),
    { ...size },
  );

  // Link previews are re-fetched often; a day of CDN cache keeps them fast
  // without pinning a stale card for long.
  image.headers.set(
    "cache-control",
    "public, max-age=600, s-maxage=86400, stale-while-revalidate=604800",
  );

  return image;
}
