import { NextResponse } from "next/server";
import {
  ADMIN_LOG_COOKIE_NAME,
  getExpectedAdminLogToken,
  verifyAdminLogPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = typeof body?.password === "string" ? body.password.trim() : "";

    if (!password) {
      return NextResponse.json(
        { ok: false, error: "Please enter the admin password." },
        { status: 400 }
      );
    }

    const valid = await verifyAdminLogPassword(password);
    if (!valid) {
      return NextResponse.json(
        { ok: false, error: "Incorrect admin password." },
        { status: 401 }
      );
    }

    const token = await getExpectedAdminLogToken();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_LOG_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_LOG_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
