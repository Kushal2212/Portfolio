import { NextResponse } from "next/server";
import { incrementPostViews } from "@/lib/posts";
import { hasAnalyticsConsent } from "@/lib/consent";
import { isTrackableHost } from "@/lib/analytics";
import { hasAdminSession } from "@/lib/session";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";

  if (!isTrackableHost(request.headers.get("host"))) {
    return new NextResponse(null, { status: 204 });
  }

  if (!hasAnalyticsConsent(cookieHeader)) {
    return new NextResponse(null, { status: 204 });
  }

  // Owner views from a signed-in admin browser should not inflate post counts.
  if (await hasAdminSession(cookieHeader)) {
    return new NextResponse(null, { status: 204 });
  }

  const ip = getClientIp(request.headers);
  if (!rateLimit(`views:${ip}`, 30, 60_000).success) {
    return new NextResponse(null, { status: 429 });
  }

  try {
    const { slug } = (await request.json()) as { slug?: string };
    if (slug && /^[a-z0-9-]{1,120}$/.test(slug)) {
      await incrementPostViews(slug);
    }
  } catch {
    // ignore
  }
  return new NextResponse(null, { status: 204 });
}
