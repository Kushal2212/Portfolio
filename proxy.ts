import { NextResponse, type NextRequest } from "next/server";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);
  const isAdmin = session?.role === "ADMIN";

  // Let the login page decide using a database-backed check. Redirecting from
  // here on token alone can loop when the account has been deleted.
  if (pathname === "/control-room/login") {
    return NextResponse.next();
  }

  if (!isAdmin) {
    const url = new URL("/control-room/login", request.url);
    if (pathname !== "/control-room") url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/control-room/:path*"],
};
