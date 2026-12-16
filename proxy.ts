import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  AUTH_COOKIE_NAME,
  isComingSoonEnabled,
  isValidAccessCookie,
  sanitizeNextPath,
} from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Private admin access-log route enforces its own separate admin authentication
  if (pathname === "/access-log" || pathname.startsWith("/access-log/")) {
    return NextResponse.next();
  }

  if (!isComingSoonEnabled()) {
    if (pathname === "/coming-soon") {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  const cookieValue = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const isAuthenticated = await isValidAccessCookie(cookieValue);

  if (pathname === "/coming-soon") {
    if (isAuthenticated) {
      const target = sanitizeNextPath(searchParams.get("next"));
      return NextResponse.redirect(new URL(target, request.url));
    }
    return NextResponse.next();
  }

  if (!isAuthenticated) {
    const comingSoonUrl = new URL("/coming-soon", request.url);
    if (pathname !== "/") {
      const fullPath = `${pathname}${request.nextUrl.search}`;
      comingSoonUrl.searchParams.set("next", fullPath);
    }
    return NextResponse.redirect(comingSoonUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|webp|gif|ico|docx|pdf)$).*)",
  ],
};
