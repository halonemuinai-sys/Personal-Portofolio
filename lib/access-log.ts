import fs from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";

export type AccessEventType =
  | "visit"
  | "click"
  | "duration"
  | "unlock_success"
  | "unlock_failed"
  | "lock";

export interface AccessEventRecord {
  id: number;
  createdAt: string;
  site: string;
  ip: string;
  eventType: AccessEventType;
  eventName: string;
  path: string;
  target: string | null;
  durationMs: number | null;
  referrer: string | null;
  userAgent: string;
  browser: string;
  os: string;
  device: string;
  sessionId: string | null;
}

export interface AccessLogSummary {
  totalEvents: number;
  totalVisits: number;
  totalClicks: number;
  uniqueIps: number;
  unlockSuccess: number;
  unlockFailed: number;
  avgDurationMs: number;
  topIps: Array<{ ip: string; count: number; lastSeen: string; visits: number; clicks: number; totalDurationMs: number }>;
  topEvents: Array<{ name: string; count: number }>;
}

const LOCAL_LOG_FILE = path.join(process.cwd(), ".data", "access-events.jsonl");

let pool: Pool | null = null;
let schemaReadyPromise: Promise<void> | null = null;

function getPool(): Pool | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: url,
      max: 4,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }
  return pool;
}

async function ensureSchema(db: Pool): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await db.query(`
        CREATE TABLE IF NOT EXISTS access_events (
          id BIGSERIAL PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          site VARCHAR(120) NOT NULL DEFAULT 'arissetiyono.com',
          ip VARCHAR(64) NOT NULL,
          event_type VARCHAR(32) NOT NULL,
          event_name VARCHAR(120) NOT NULL,
          path VARCHAR(300) NOT NULL DEFAULT '/',
          target VARCHAR(300),
          duration_ms INTEGER,
          referrer VARCHAR(500),
          user_agent VARCHAR(500) NOT NULL DEFAULT '',
          browser VARCHAR(64) NOT NULL DEFAULT 'Unknown',
          os VARCHAR(64) NOT NULL DEFAULT 'Unknown',
          device VARCHAR(32) NOT NULL DEFAULT 'Desktop',
          session_id VARCHAR(64)
        );
      `);
      await db.query(`CREATE INDEX IF NOT EXISTS idx_access_events_created_at ON access_events (created_at DESC);`);
      await db.query(`CREATE INDEX IF NOT EXISTS idx_access_events_ip ON access_events (ip);`);
      await db.query(`CREATE INDEX IF NOT EXISTS idx_access_events_type ON access_events (event_type);`);
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  await schemaReadyPromise;
}

export function extractClientIp(headers: Headers): string {
  const candidates = [
    headers.get("cf-connecting-ip"),
    headers.get("x-forwarded-for")?.split(",")[0],
    headers.get("x-real-ip"),
  ];
  for (const raw of candidates) {
    const cleaned = raw?.trim();
    if (cleaned) {
      return cleaned.replace(/^::ffff:/, "").slice(0, 64);
    }
  }
  return "127.0.0.1";
}

export function parseUserAgent(uaRaw: string): { browser: string; os: string; device: string } {
  const ua = uaRaw || "";
  let device = "Desktop";
  if (/ipad|tablet|playbook|silk/i.test(ua)) {
    device = "Tablet";
  } else if (/mobile|iphone|ipod|android.*mobile|blackberry|opera mini|iemobile/i.test(ua)) {
    device = "Mobile";
  } else if (/bot|crawler|spider|curl|wget|python|node|go-http/i.test(ua)) {
    device = "Bot/CLI";
  }

  let os = "Unknown";
  if (/windows nt/i.test(ua)) os = "Windows";
  else if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
  else if (/mac os x|macintosh/i.test(ua)) os = "macOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/linux/i.test(ua)) os = "Linux";

  let browser = "Unknown";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/opr\/|opera/i.test(ua)) browser = "Opera";
  else if (/chrome\/|crios\//i.test(ua)) browser = "Chrome";
  else if (/firefox\/|fxios\//i.test(ua)) browser = "Firefox";
  else if (/safari\//i.test(ua) && !/chrome/i.test(ua)) browser = "Safari";
  else if (/curl/i.test(ua)) browser = "curl";
  else if (/node/i.test(ua)) browser = "Node.js";

  return { browser, os, device };
}

export interface NewAccessEventInput {
  site?: string;
  ip: string;
  eventType: AccessEventType;
  eventName: string;
  path?: string;
  target?: string | null;
  durationMs?: number | null;
  referrer?: string | null;
  userAgent?: string;
  sessionId?: string | null;
}

export async function recordAccessEvent(input: NewAccessEventInput): Promise<void> {
  const site = (input.site || "arissetiyono.com").slice(0, 120);
  const ip = (input.ip || "unknown").slice(0, 64);
  const eventType = input.eventType;
  const eventName = (input.eventName || eventType).slice(0, 120);
  const cleanPath = (input.path || "/").slice(0, 300);
  const target = input.target ? input.target.slice(0, 300) : null;
  const durationMs =
    typeof input.durationMs === "number" && Number.isFinite(input.durationMs) && input.durationMs >= 0
      ? Math.min(Math.round(input.durationMs), 86_400_000)
      : null;
  const referrer = input.referrer ? input.referrer.slice(0, 500) : null;
  const userAgent = (input.userAgent || "").slice(0, 500);
  const sessionId = input.sessionId ? input.sessionId.slice(0, 64) : null;
  const { browser, os, device } = parseUserAgent(userAgent);

  const db = getPool();
  if (db) {
    await ensureSchema(db);
    await db.query(
      `INSERT INTO access_events
        (site, ip, event_type, event_name, path, target, duration_ms, referrer, user_agent, browser, os, device, session_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
      [site, ip, eventType, eventName, cleanPath, target, durationMs, referrer, userAgent, browser, os, device, sessionId]
    );
    return;
  }

  // Local dev JSONL fallback when DATABASE_URL is not configured
  await fs.mkdir(path.dirname(LOCAL_LOG_FILE), { recursive: true });
  const record: AccessEventRecord = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    createdAt: new Date().toISOString(),
    site,
    ip,
    eventType,
    eventName,
    path: cleanPath,
    target,
    durationMs,
    referrer,
    userAgent,
    browser,
    os,
    device,
    sessionId,
  };
  await fs.appendFile(LOCAL_LOG_FILE, `${JSON.stringify(record)}\n`, "utf8");
}

export interface QueryAccessLogOptions {
  days?: number; // 0 = all
  eventType?: string;
  search?: string;
  limit?: number;
}

function buildSummary(records: AccessEventRecord[]): AccessLogSummary {
  const ipMap = new Map<
    string,
    { count: number; lastSeen: string; visits: number; clicks: number; totalDurationMs: number }
  >();
  const eventCountMap = new Map<string, number>();

  let totalVisits = 0;
  let totalClicks = 0;
  let unlockSuccess = 0;
  let unlockFailed = 0;
  let durationSum = 0;
  let durationCount = 0;

  for (const r of records) {
    if (r.eventType === "visit") totalVisits++;
    if (r.eventType === "click") {
      totalClicks++;
      eventCountMap.set(r.eventName, (eventCountMap.get(r.eventName) || 0) + 1);
    }
    if (r.eventType === "unlock_success") unlockSuccess++;
    if (r.eventType === "unlock_failed") unlockFailed++;
    if (r.eventType === "duration" && typeof r.durationMs === "number" && r.durationMs > 0) {
      durationSum += r.durationMs;
      durationCount++;
    }

    const existing = ipMap.get(r.ip);
    if (!existing) {
      ipMap.set(r.ip, {
        count: 1,
        lastSeen: r.createdAt,
        visits: r.eventType === "visit" ? 1 : 0,
        clicks: r.eventType === "click" ? 1 : 0,
        totalDurationMs: r.eventType === "duration" && r.durationMs ? r.durationMs : 0,
      });
    } else {
      existing.count++;
      if (r.createdAt > existing.lastSeen) existing.lastSeen = r.createdAt;
      if (r.eventType === "visit") existing.visits++;
      if (r.eventType === "click") existing.clicks++;
      if (r.eventType === "duration" && r.durationMs) existing.totalDurationMs += r.durationMs;
    }
  }

  const topIps = Array.from(ipMap.entries())
    .map(([ip, stats]) => ({ ip, ...stats }))
    .sort((a, b) => (a.lastSeen < b.lastSeen ? 1 : -1))
    .slice(0, 12);

  const topEvents = Array.from(eventCountMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    totalEvents: records.length,
    totalVisits,
    totalClicks,
    uniqueIps: ipMap.size,
    unlockSuccess,
    unlockFailed,
    avgDurationMs: durationCount > 0 ? Math.round(durationSum / durationCount) : 0,
    topIps,
    topEvents,
  };
}

export async function queryAccessEvents(
  options: QueryAccessLogOptions = {}
): Promise<{ events: AccessEventRecord[]; summary: AccessLogSummary; storage: "postgresql" | "local" }> {
  const days = typeof options.days === "number" ? options.days : 7;
  const eventType = options.eventType && options.eventType !== "all" ? options.eventType : "";
  const search = options.search?.trim().toLowerCase() || "";
  const limit = Math.min(Math.max(options.limit || 200, 10), 500);

  const db = getPool();
  if (db) {
    await ensureSchema(db);
    const clauses: string[] = [];
    const params: unknown[] = [];

    if (days > 0) {
      params.push(days);
      clauses.push(`created_at >= NOW() - ($${params.length} || ' days')::INTERVAL`);
    }
    if (eventType) {
      if (eventType === "unlock") {
        clauses.push(`event_type IN ('unlock_success', 'unlock_failed', 'lock')`);
      } else {
        params.push(eventType);
        clauses.push(`event_type = $${params.length}`);
      }
    }
    if (search) {
      params.push(`%${search}%`);
      const p = `$${params.length}`;
      clauses.push(
        `(LOWER(ip) LIKE ${p} OR LOWER(event_name) LIKE ${p} OR LOWER(path) LIKE ${p} OR LOWER(COALESCE(target, '')) LIKE ${p} OR LOWER(browser) LIKE ${p} OR LOWER(os) LIKE ${p})`
      );
    }

    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
    const { rows } = await db.query(
      `SELECT id, created_at, site, ip, event_type, event_name, path, target, duration_ms, referrer, user_agent, browser, os, device, session_id
       FROM access_events
       ${whereSql}
       ORDER BY created_at DESC
       LIMIT 2000`,
      params
    );

    const allMatched: AccessEventRecord[] = rows.map((row) => ({
      id: Number(row.id),
      createdAt: new Date(row.created_at).toISOString(),
      site: row.site,
      ip: row.ip,
      eventType: row.event_type as AccessEventType,
      eventName: row.event_name,
      path: row.path,
      target: row.target,
      durationMs: row.duration_ms !== null ? Number(row.duration_ms) : null,
      referrer: row.referrer,
      userAgent: row.user_agent,
      browser: row.browser,
      os: row.os,
      device: row.device,
      sessionId: row.session_id,
    }));

    return {
      events: allMatched.slice(0, limit),
      summary: buildSummary(allMatched),
      storage: "postgresql",
    };
  }

  // Local fallback reader
  let records: AccessEventRecord[] = [];
  try {
    const raw = await fs.readFile(LOCAL_LOG_FILE, "utf8");
    records = raw
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as AccessEventRecord)
      .reverse();
  } catch {
    records = [];
  }

  const cutoff = days > 0 ? Date.now() - days * 86_400_000 : 0;
  const filtered = records.filter((r) => {
    if (cutoff > 0 && new Date(r.createdAt).getTime() < cutoff) return false;
    if (eventType) {
      if (eventType === "unlock") {
        if (!["unlock_success", "unlock_failed", "lock"].includes(r.eventType)) return false;
      } else if (r.eventType !== eventType) {
        return false;
      }
    }
    if (search) {
      const hay = `${r.ip} ${r.eventName} ${r.path} ${r.target || ""} ${r.browser} ${r.os}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  return {
    events: filtered.slice(0, limit),
    summary: buildSummary(filtered),
    storage: "local",
  };
}
