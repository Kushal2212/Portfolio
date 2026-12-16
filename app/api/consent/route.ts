import { NextResponse } from "next/server";
import {
  CONSENT_COOKIE,
  CONSENT_MAX_AGE_SECONDS,
  VISITOR_COOKIE,
  serializeConsentValue,
} from "@/lib/consent";

export const runtime = "nodejs";

/**
 * Records the visitor's analytics choice in the shared first-party cookie.
 * Withdrawing analytics also expires the visitor identifier server-side, since
 * kd_vid is HttpOnly and cannot be removed by client JavaScript.
 */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
      if (host && originHost !== host) {
        return NextResponse.json({ error: "Cross-origin request blocked." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
    }
  }

  let body: { analytics?: unknown };
  try {
    body = (await request.json()) as { analytics?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof body.analytics !== "boolean") {
    return NextResponse.json({ error: "analytics must be a boolean." }, { status: 400 });
  }

  const analytics = body.analytics;
  const secure = process.env.NODE_ENV === "production";
  const response = new NextResponse(null, { status: 204 });

  response.cookies.set(CONSENT_COOKIE, serializeConsentValue(analytics), {
    httpOnly: false,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: CONSENT_MAX_AGE_SECONDS,
  });

  if (!analytics) {
    response.cookies.set(VISITOR_COOKIE, "", {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: 0,
    });
  }

  return response;
}
