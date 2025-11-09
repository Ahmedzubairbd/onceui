import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const PROTECTED_PATHS = ["/dashboard", "/api/projects"];

export function middleware(request: NextRequest) {
  const sessionToken = request.cookies.get("once_admin_token")?.value;
  const expectedToken = process.env.ADMIN_SESSION_TOKEN;
  const isAuthenticated = Boolean(
    sessionToken && expectedToken && sessionToken === expectedToken,
  );

  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PATHS.some((path) => pathname.startsWith(path));

  if (!isAuthenticated && isProtected) {
    const url = new URL("/login", request.url);
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthenticated && pathname === "/login") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/projects/:path*", "/login"],
};
