import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_LOG_COOKIE_NAME, isValidAdminLogCookie } from "@/lib/auth";
import { queryAccessEvents } from "@/lib/access-log";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const isAdmin = await isValidAdminLogCookie(cookieStore.get(ADMIN_LOG_COOKIE_NAME)?.value);
  if (!isAdmin) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const daysParam = Number(searchParams.get("days") ?? "7");
  const days = Number.isFinite(daysParam) && daysParam >= 0 ? daysParam : 7;
  const eventType = searchParams.get("type") || "all";
  const search = searchParams.get("q") || "";
  const limitParam = Number(searchParams.get("limit") ?? "200");
  const limit = Number.isFinite(limitParam) ? limitParam : 200;

  try {
    const data = await queryAccessEvents({ days, eventType, search, limit });
    return NextResponse.json({ ok: true, ...data });
  } catch (err) {
    console.error("Failed to query access log:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to read access logs." },
      { status: 500 }
    );
  }
}
