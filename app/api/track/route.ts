import { NextResponse } from "next/server";
import {
  extractClientIp,
  recordAccessEvent,
  type AccessEventType,
} from "@/lib/access-log";

const ALLOWED_TYPES = new Set<AccessEventType>(["visit", "click", "duration"]);

export async function POST(request: Request) {
  try {
    const rawText = await request.text();
    if (!rawText || rawText.length > 4096) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const body = JSON.parse(rawText);
    const eventType = body?.eventType as AccessEventType;
    if (!ALLOWED_TYPES.has(eventType)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const pagePath = typeof body?.path === "string" ? body.path : "/";
    if (pagePath.startsWith("/access-log")) {
      return NextResponse.json({ ok: true });
    }

    const ip = extractClientIp(request.headers);
    const userAgent = request.headers.get("user-agent") || "";
    const host = (request.headers.get("host") || "arissetiyono.com").split(":")[0];

    await recordAccessEvent({
      site: host,
      ip,
      eventType,
      eventName: typeof body?.eventName === "string" ? body.eventName : eventType,
      path: pagePath,
      target: typeof body?.target === "string" ? body.target : null,
      durationMs: typeof body?.durationMs === "number" ? body.durationMs : null,
      referrer: typeof body?.referrer === "string" ? body.referrer : null,
      userAgent,
      sessionId: typeof body?.sessionId === "string" ? body.sessionId : null,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
