import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import { isBot, isTrackableHost, normalizeReferrer, parseUserAgent } from "@/lib/analytics";
import { VISITOR_COOKIE, getCookieValue, hasAnalyticsConsent } from "@/lib/consent";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { hasAdminSession } from "@/lib/session";

export const runtime = "nodejs";

const VISIT_RETENTION_MS = 365 * 24 * 60 * 60 * 1000;
const PURGE_INTERVAL_MS = 24 * 60 * 60 * 1000;

export async function POST(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";

  // Ignore local development, LAN and preview deployments entirely.
  if (!isTrackableHost(request.headers.get("host"))) {
    return new NextResponse(null, { status: 204 });
  }

  // Analytics is opt-in and enforced server-side against the consent cookie.
  if (!hasAnalyticsConsent(cookieHeader)) {
    return new NextResponse(null, { status: 204 });
  }

  const ip = getClientIp(request.headers);
  const limit = rateLimit(`track:${ip}`, 60, 60_000);
  if (!limit.success) return new NextResponse(null, { status: 429 });

  let body: { path?: string; referrer?: string };
  try {
    body = await request.json();
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  const path = (body.path || "/").slice(0, 300);
  if (!path.startsWith("/") || path.startsWith("/control-room") || path.startsWith("/api")) {
    return new NextResponse(null, { status: 204 });
  }

  const ua = request.headers.get("user-agent") || "";
  if (isBot(ua)) return new NextResponse(null, { status: 204 });

  // Don't count the owner browsing their own site while signed in to admin.
  if (await hasAdminSession(cookieHeader)) {
    return new NextResponse(null, { status: 204 });
  }

  const { device, browser, os } = parseUserAgent(ua);
  const host = request.headers.get("host") || undefined;
  const referrer = normalizeReferrer(body.referrer || null, host);
  const country = request.headers.get("x-vercel-ip-country") || null;

  const existingId = getCookieValue(cookieHeader, VISITOR_COOKIE);
  const keepExisting = Boolean(existingId && /^[A-Za-z0-9_-]{8,64}$/.test(existingId));
  const visitorId = keepExisting ? existingId! : randomUUID();

  try {
    // Opportunistic retention cleanup: visits older than 12 months are removed.
    const retention = globalThis as unknown as { __visitPurgeAt?: number };
    if (!retention.__visitPurgeAt || Date.now() - retention.__visitPurgeAt > PURGE_INTERVAL_MS) {
      retention.__visitPurgeAt = Date.now();
      await prisma.visit
        .deleteMany({ where: { createdAt: { lt: new Date(Date.now() - VISIT_RETENTION_MS) } } })
        .catch(() => undefined);
    }

    await prisma.visit.create({
      data: {
        visitorId,
        path,
        referrer,
        country,
        device,
        browser,
        os,
      },
    });
  } catch (error) {
    console.error("track failed", error);
    return new NextResponse(null, { status: 204 });
  }

  const response = new NextResponse(null, { status: 204 });
  if (!keepExisting) {
    response.cookies.set(VISITOR_COOKIE, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  return response;
}
