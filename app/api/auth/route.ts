import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  getExpectedAccessToken,
  verifyPortfolioPassword,
} from "@/lib/auth";
import { extractClientIp, recordAccessEvent } from "@/lib/access-log";

export async function POST(request: Request) {
  const ip = extractClientIp(request.headers);
  const userAgent = request.headers.get("user-agent") || "";
  const host = (request.headers.get("host") || "arissetiyono.com").split(":")[0];

  try {
    const body = await request.json();
    const password = typeof body?.password === "string" ? body.password.trim() : "";

    if (!password) {
      return NextResponse.json(
        { ok: false, error: "Please enter your password." },
        { status: 400 }
      );
    }

    const isValid = await verifyPortfolioPassword(password);
    if (!isValid) {
      recordAccessEvent({
        site: host,
        ip,
        eventType: "unlock_failed",
        eventName: "portfolio-unlock-failed",
        path: "/coming-soon",
        userAgent,
      }).catch(() => {});

      return NextResponse.json(
        { ok: false, error: "Incorrect password. Please try again." },
        { status: 401 }
      );
    }

    recordAccessEvent({
      site: host,
      ip,
      eventType: "unlock_success",
      eventName: "portfolio-unlock-success",
      path: "/coming-soon",
      userAgent,
    }).catch(() => {});

    const token = await getExpectedAccessToken();
    const response = NextResponse.json({ ok: true });

    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  const ip = extractClientIp(request.headers);
  const userAgent = request.headers.get("user-agent") || "";
  const host = (request.headers.get("host") || "arissetiyono.com").split(":")[0];

  recordAccessEvent({
    site: host,
    ip,
    eventType: "lock",
    eventName: "portfolio-locked",
    path: "/",
    userAgent,
  }).catch(() => {});

  const response = NextResponse.json({ ok: true });
  response.cookies.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
