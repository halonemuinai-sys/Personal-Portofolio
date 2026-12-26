"use client";

import { useState, useEffect, useCallback, useMemo, type FormEvent } from "react";
import {
  RefreshCw,
  LogOut,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
  Bot,
  Activity,
} from "lucide-react";
import { Alert } from "@/components/arc/alert/alert";
import { Badge, type BadgeTone } from "@/components/arc/badge/badge";
import { Button } from "@/components/arc/button/button";
import { CopyButton } from "@/components/arc/copy-button/copy-button";
import { Drawer, DrawerContent, useDrawerItem } from "@/components/arc/drawer/drawer";
import { EmptyState } from "@/components/arc/empty-state/empty-state";
import { MetricCard } from "@/components/arc/metric-card/metric-card";
import { PasswordField } from "@/components/arc/password-field/password-field";
import { SearchField } from "@/components/arc/search-field/search-field";
import SegmentedControl from "@/components/arc/segmented-control/segmented-control";
import { Skeleton } from "@/components/arc/skeleton/skeleton";
import {
  SortableDataTable,
  type DataColumn,
} from "@/components/arc/sortable-data-table/sortable-data-table";
import { ThemeSwitch, type Theme } from "@/components/arc/theme-switch/theme-switch";
import type { AccessEventRecord, AccessLogSummary } from "@/lib/access-log";
import styles from "./access-log.module.css";

interface AccessLogDashboardProps {
  initialAuthenticated: boolean;
}

type TableRow = Record<string, unknown> & {
  id: string;
  createdAt: string;
  timeLabel: string;
  ip: string;
  eventType: AccessEventRecord["eventType"];
  eventName: string;
  path: string;
  target: string | null;
  durationSec: number;
  durationLabel: string;
  device: string;
  deviceLabel: string;
  raw: AccessEventRecord;
};

const RANGE_OPTIONS = [
  { value: "1", label: "24 hours" },
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "0", label: "All time" },
];

const TYPE_OPTIONS = [
  { value: "all", label: "All" },
  { value: "visit", label: "Visits" },
  { value: "click", label: "Clicks" },
  { value: "unlock", label: "Unlocks" },
  { value: "duration", label: "Duration" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Deterministic UTC+7 (WIB) formatting so server and client render identically. */
function formatWib(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const wib = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  const day = String(wib.getUTCDate()).padStart(2, "0");
  const mon = MONTHS[wib.getUTCMonth()] ?? "";
  const hh = String(wib.getUTCHours()).padStart(2, "0");
  const mm = String(wib.getUTCMinutes()).padStart(2, "0");
  const ss = String(wib.getUTCSeconds()).padStart(2, "0");
  return `${day} ${mon}, ${hh}:${mm}:${ss}`;
}

function formatDuration(ms: number | null): string {
  if (ms === null || ms <= 0) return "0s";
  const totalSec = Math.round(ms / 1000);
  if (totalSec < 60) return `${totalSec}s`;
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  if (min < 60) return sec > 0 ? `${min}m ${sec}s` : `${min}m`;
  const hr = Math.floor(min / 60);
  const remMin = min % 60;
  return `${hr}h ${remMin}m`;
}

function badgeMeta(type: AccessEventRecord["eventType"]): { label: string; tone: BadgeTone } {
  switch (type) {
    case "visit":
      return { label: "Visit", tone: "neutral" };
    case "click":
      return { label: "Click", tone: "info" };
    case "duration":
      return { label: "Duration", tone: "warning" };
    case "unlock_success":
      return { label: "Unlock ok", tone: "success" };
    case "unlock_failed":
      return { label: "Unlock failed", tone: "danger" };
    case "lock":
      return { label: "Locked", tone: "neutral" };
  }
}

function DeviceIcon({ device }: { device: string }) {
  if (device === "Mobile") return <Smartphone size={14} strokeWidth={1.75} aria-hidden="true" />;
  if (device === "Tablet") return <Tablet size={14} strokeWidth={1.75} aria-hidden="true" />;
  if (device === "Bot/CLI") return <Bot size={14} strokeWidth={1.75} aria-hidden="true" />;
  return <Monitor size={14} strokeWidth={1.75} aria-hidden="true" />;
}

export default function AccessLogDashboard({ initialAuthenticated }: AccessLogDashboardProps) {
  const [theme, setTheme] = useState<Theme>("light");
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [range, setRange] = useState<string>("7");
  const [eventType, setEventType] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  const [events, setEvents] = useState<AccessEventRecord[]>([]);
  const [summary, setSummary] = useState<AccessLogSummary | null>(null);
  const [storage, setStorage] = useState<string>("postgresql");
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [loadError, setLoadError] = useState<string>("");
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const [selectedEvent, setSelectedEvent] = useState<AccessEventRecord | null>(null);
  const drawerEvent = useDrawerItem(selectedEvent);

  // Scope Arc neutral accent and light/dark theme to this route only, clean up on leave.
  useEffect(() => {
    const root = document.documentElement;
    const saved = window.localStorage.getItem("arc_access_log_theme");
    const initial: Theme = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    root.setAttribute("data-accent", "neutral");
    root.setAttribute("data-theme", initial);

    return () => {
      root.removeAttribute("data-accent");
      root.removeAttribute("data-theme");
    };
  }, []);

  const handleThemeChange = (next: Theme) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("arc_access_log_theme", next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 220);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchLogs = useCallback(
    async (manual = false) => {
      if (!authenticated) return;
      if (manual) setRefreshing(true);
      else if (status === "idle") setStatus("loading");
      setLoadError("");

      try {
        const params = new URLSearchParams({
          days: range,
          type: eventType,
          q: debouncedSearch,
          limit: "250",
        });
        const res = await fetch(`/api/access-log?${params.toString()}`, { cache: "no-store" });
        if (res.status === 401) {
          setAuthenticated(false);
          setStatus("idle");
          return;
        }
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setLoadError(data?.error || "Logs could not load. Check the database connection and try again.");
          setStatus("error");
          return;
        }
        setEvents(data.events || []);
        setSummary(data.summary || null);
        setStorage(data.storage || "postgresql");
        setStatus("ready");
      } catch {
        setLoadError("Could not reach the server. Check your connection and try again.");
        setStatus("error");
      } finally {
        setRefreshing(false);
      }
    },
    [authenticated, range, eventType, debouncedSearch, status]
  );

  useEffect(() => {
    if (authenticated) {
      fetchLogs(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated, range, eventType, debouncedSearch]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setAuthError("Enter the admin password to continue.");
      return;
    }
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/access-log/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setAuthError(
          data?.error || "Password did not match. Verify ADMIN_LOG_PASSWORD and try again."
        );
        setAuthLoading(false);
        return;
      }
      setPassword("");
      setStatus("loading");
      setAuthenticated(true);
      setAuthLoading(false);
    } catch {
      setAuthError("Could not reach the server. Check your connection and try again.");
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await fetch("/api/access-log/auth", { method: "DELETE" });
    setAuthenticated(false);
    setEvents([]);
    setSummary(null);
    setSelectedEvent(null);
    setStatus("idle");
  };

  const handleResetFilters = () => {
    setRange("7");
    setEventType("all");
    setSearch("");
  };

  const tableRows: TableRow[] = useMemo(
    () =>
      events.map((ev) => ({
        id: String(ev.id),
        createdAt: ev.createdAt,
        timeLabel: formatWib(ev.createdAt),
        ip: ev.ip,
        eventType: ev.eventType,
        eventName: ev.eventName,
        path: ev.path,
        target: ev.target,
        durationSec: ev.durationMs ? Math.round(ev.durationMs / 1000) : 0,
        durationLabel: ev.durationMs ? formatDuration(ev.durationMs) : "0s",
        device: ev.device,
        deviceLabel: `${ev.browser}, ${ev.os}`,
        raw: ev,
      })),
    [events]
  );

  const selectedIpEvents = useMemo(() => {
    if (!drawerEvent) return [];
    return events.filter((ev) => ev.ip === drawerEvent.ip).slice(0, 20);
  }, [drawerEvent, events]);

  const columns: DataColumn<TableRow>[] = useMemo(
    () => [
      {
        key: "createdAt",
        label: "Time (WIB)",
        sortable: true,
        width: 150,
        render: (_val, row) => <span className={`${styles.mono} ${styles.cellMuted}`}>{row.timeLabel}</span>,
      },
      {
        key: "ip",
        label: "IP address",
        sortable: true,
        width: 150,
        render: (_val, row) => (
          <button
            type="button"
            className={`${styles.ipButton} ${styles.mono}`}
            onClick={() => setSelectedEvent(row.raw)}
            title="Inspect this IP"
          >
            {row.ip}
          </button>
        ),
      },
      {
        key: "eventType",
        label: "Status",
        sortable: true,
        width: 130,
        render: (_val, row) => {
          const meta = badgeMeta(row.eventType);
          return (
            <Badge tone={meta.tone} dot size="sm">
              {meta.label}
            </Badge>
          );
        },
      },
      {
        key: "eventName",
        label: "Action",
        sortable: true,
        render: (_val, row) => <span>{row.eventName}</span>,
      },
      {
        key: "path",
        label: "Page and target",
        sortable: true,
        render: (_val, row) => {
          const full = row.target ? `${row.path} (${row.target})` : row.path;
          return (
            <span className={`${styles.cellPath} ${styles.cellMuted}`} title={full}>
              {full}
            </span>
          );
        },
      },
      {
        key: "durationSec",
        label: "Duration",
        numeric: true,
        sortable: true,
        width: 100,
        render: (_val, row) => (
          <span className={styles.mono}>
            {row.raw.durationMs ? row.durationLabel : "0s"}
          </span>
        ),
      },
      {
        key: "deviceLabel",
        label: "Device",
        sortable: true,
        render: (_val, row) => (
          <span className={styles.deviceCell} title={row.raw.userAgent}>
            <DeviceIcon device={row.device} />
            <span>{row.deviceLabel}</span>
          </span>
        ),
      },
    ],
    []
  );

  if (!authenticated) {
    return (
      <div className={styles.authWrap}>
        <header className={styles.authHeader}>
          <span className={styles.brandSurface}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/as-logo.png" alt="Aris Setiyono" className={styles.brandMark} />
          </span>
          <ThemeSwitch theme={theme} onThemeChange={handleThemeChange} iconOnly label="Switch color theme" />
        </header>

        <main className={styles.authMain}>
          <section className={styles.authCard} aria-labelledby="admin-login-heading">
            <div className={styles.authHeading}>
              <h1 id="admin-login-heading" className={styles.authTitle}>
                Access log
              </h1>
              <p className={styles.subtitle}>
                Sign in with the private admin password to inspect visitor IPs, clicks, and session duration.
              </p>
            </div>

            {authError && <Alert tone="danger" title={authError} />}

            <form onSubmit={handleLogin} className={styles.authForm}>
              <PasswordField
                label="Admin password"
                description="Separate from the portfolio guest password."
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (authError) setAuthError("");
                }}
                autoFocus
                autoComplete="current-password"
                disabled={authLoading}
              />

              <Button type="submit" loading={authLoading}>
                Sign in
              </Button>
            </form>
          </section>
        </main>

        <footer className={styles.authFooter}>
          <span>Private telemetry for arissetiyono.com</span>
          <span>Server-side session cookie</span>
        </footer>
      </div>
    );
  }

  const avgSeconds = summary ? Math.round(summary.avgDurationMs / 1000) : 0;

  return (
    <div className={styles.shell}>
      <main className={styles.page}>
        {/* Page Header */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.brandSurface}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/as-logo.png" alt="Aris Setiyono" className={styles.brandMark} />
            </span>
            <div className={styles.titleGroup}>
              <h1 className={styles.title}>Access log</h1>
              <p className={styles.subtitle}>
                Visitor IP addresses, clicks, password attempts, and session duration for arissetiyono.com
              </p>
            </div>
          </div>

          <div className={styles.tools}>
            <ThemeSwitch theme={theme} onThemeChange={handleThemeChange} iconOnly label="Switch color theme" />
            <a
              href="https://analytics.arissetiyono.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
            >
              <span>Open Umami</span>
              <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <Button variant="secondary" onClick={handleSignOut}>
              <LogOut size={15} strokeWidth={1.75} aria-hidden="true" />
              Sign out
            </Button>
            <Button onClick={() => fetchLogs(true)} loading={refreshing}>
              <RefreshCw size={15} strokeWidth={1.75} aria-hidden="true" />
              Refresh logs
            </Button>
          </div>
        </header>

        {/* Inline Error */}
        {status === "error" && (
          <Alert tone="danger" title={loadError || "Access log could not load"}>
            <Button variant="secondary" size="sm" onClick={() => fetchLogs(true)}>
              Try again
            </Button>
          </Alert>
        )}

        {/* KPI Row */}
        <section className={styles.kpis} aria-label="Key metrics" aria-busy={status === "loading"}>
          {status === "ready" && summary ? (
            <>
              <MetricCard
                label="Unique IPs"
                value={summary.uniqueIps}
                context={`${summary.totalVisits} recorded visits`}
              />
              <MetricCard
                label="Tracked clicks"
                value={summary.totalClicks}
                context="Contact links, CV, and projects"
              />
              <MetricCard
                label="Average time on page"
                value={avgSeconds}
                suffix="s"
                context="Measured on tab switch or exit"
              />
              <MetricCard
                label="Portfolio unlocks"
                value={summary.unlockSuccess}
                context={`${summary.unlockFailed} failed attempts`}
              />
            </>
          ) : (
            [0, 1, 2, 3].map((i) => <Skeleton key={i} lines={2} className={styles.kpiSkeleton} />)
          )}
        </section>

        {/* Recent Visitor IPs + Top Clicks */}
        {status === "ready" && summary && (summary.topIps.length > 0 || summary.topEvents.length > 0) && (
          <section className={styles.insightsGrid} aria-label="IP and click summary">
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h2 className={styles.sectionTitle}>Recent visitor IPs</h2>
                <p className={styles.sectionHint}>Select an IP to filter the log</p>
              </div>
              <div className={styles.ipList}>
                {summary.topIps.map((item) => {
                  const active = search.trim() === item.ip;
                  return (
                    <button
                      key={item.ip}
                      type="button"
                      onClick={() => setSearch(active ? "" : item.ip)}
                      className={`${styles.ipRow} ${active ? styles.ipRowActive : ""}`}
                    >
                      <span className={styles.ipRowTop}>
                        <span className={`${styles.ipText} ${styles.mono}`}>{item.ip}</span>
                        <Badge tone={active ? "info" : "neutral"} size="sm">
                          {item.count} events
                        </Badge>
                      </span>
                      <span className={styles.ipMeta}>
                        {item.visits} visits, {item.clicks} clicks, {formatDuration(item.totalDurationMs)}
                      </span>
                      <span className={styles.ipTime}>Last seen {formatWib(item.lastSeen)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <h2 className={styles.sectionTitle}>Top clicks</h2>
                <p className={styles.sectionHint}>Most used actions</p>
              </div>
              {summary.topEvents.length === 0 ? (
                <p className={styles.sectionHint}>No tracked clicks in this range yet.</p>
              ) : (
                <div className={styles.clickList}>
                  {summary.topEvents.map((ev) => (
                    <button
                      key={ev.name}
                      type="button"
                      className={styles.clickItem}
                      onClick={() => {
                        setEventType("click");
                        setSearch(ev.name);
                      }}
                    >
                      <span className={styles.clickName}>{ev.name}</span>
                      <span className={styles.clickCount}>{ev.count}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Events Log Card */}
        <section className={styles.card} aria-label="Activity log" aria-busy={status === "loading"}>
          <div className={styles.filters}>
            <div className={styles.searchWrap}>
              <SearchField
                label="Filter logs"
                placeholder="Search IP, path, action, or browser"
                value={search}
                onValueChange={setSearch}
              />
            </div>

            <div className={styles.segmentGroup}>
              <SegmentedControl
                label="Event type"
                options={TYPE_OPTIONS}
                value={eventType}
                onValueChange={setEventType}
              />
              <SegmentedControl
                label="Time range"
                options={RANGE_OPTIONS}
                value={range}
                onValueChange={setRange}
              />
            </div>
          </div>

          {status === "loading" || status === "idle" ? (
            <Skeleton lines={6} />
          ) : tableRows.length === 0 ? (
            <EmptyState
              icon={<Activity size={20} strokeWidth={1.75} aria-hidden="true" />}
              title="No matching activity"
              description="No visits, clicks, or unlock attempts match the current filters."
              action={
                <Button variant="secondary" onClick={handleResetFilters}>
                  Reset filters
                </Button>
              }
            />
          ) : (
            <div className={styles.tableScroll}>
              <SortableDataTable
                rows={tableRows}
                columns={columns}
                rowKey="id"
                caption="Visitor IP and activity events"
                defaultSort={{ key: "createdAt", direction: "desc" }}
              />
            </div>
          )}

          <div className={styles.footerNote}>
            <span>Storage backend: {storage}</span>
            <span>Showing up to 250 most recent events</span>
          </div>
        </section>
      </main>

      {/* Right-side Detail Drawer for IP Inspection */}
      <Drawer
        open={selectedEvent !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedEvent(null);
        }}
      >
        <DrawerContent
          side="right"
          title={drawerEvent ? `Visitor ${drawerEvent.ip}` : "Visitor details"}
          description={
            drawerEvent
              ? `${drawerEvent.browser} on ${drawerEvent.os} (${drawerEvent.device})`
              : undefined
          }
        >
          {drawerEvent && (
            <div className={styles.drawerBody}>
              <div className={styles.drawerIpRow}>
                <span className={`${styles.ipText} ${styles.mono}`}>{drawerEvent.ip}</span>
                <CopyButton value={drawerEvent.ip} label="Copy IP" />
              </div>

              <div className={styles.drawerFacts}>
                <div className={styles.factCell}>
                  <span className={styles.factLabel}>Event</span>
                  <span className={styles.factValue}>{drawerEvent.eventName}</span>
                </div>
                <div className={styles.factCell}>
                  <span className={styles.factLabel}>Time (WIB)</span>
                  <span className={`${styles.factValue} ${styles.mono}`}>
                    {formatWib(drawerEvent.createdAt)}
                  </span>
                </div>
                <div className={styles.factCell}>
                  <span className={styles.factLabel}>Page</span>
                  <span className={`${styles.factValue} ${styles.mono}`}>{drawerEvent.path}</span>
                </div>
                <div className={styles.factCell}>
                  <span className={styles.factLabel}>Duration</span>
                  <span className={`${styles.factValue} ${styles.mono}`}>
                    {formatDuration(drawerEvent.durationMs)}
                  </span>
                </div>
                <div className={styles.factCell}>
                  <span className={styles.factLabel}>Referrer</span>
                  <span className={styles.factValue}>{drawerEvent.referrer || "Direct"}</span>
                </div>
                <div className={styles.factCell}>
                  <span className={styles.factLabel}>Session ID</span>
                  <span className={`${styles.factValue} ${styles.mono}`}>
                    {drawerEvent.sessionId || "None"}
                  </span>
                </div>
              </div>

              <div className={styles.factCell}>
                <span className={styles.factLabel}>User agent</span>
                <span className={styles.factValue}>{drawerEvent.userAgent || "Not sent"}</span>
              </div>

              <div className={styles.drawerActions}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSearch(drawerEvent.ip);
                    setSelectedEvent(null);
                  }}
                >
                  Filter table by IP
                </Button>
              </div>

              <div className={styles.drawerTimeline}>
                <h3 className={styles.sectionTitle}>
                  Recent events from this IP ({selectedIpEvents.length})
                </h3>
                {selectedIpEvents.map((ev) => {
                  const meta = badgeMeta(ev.eventType);
                  return (
                    <div key={ev.id} className={styles.timelineRow}>
                      <div className={styles.timelineTop}>
                        <Badge tone={meta.tone} dot size="sm">
                          {meta.label}
                        </Badge>
                        <span className={`${styles.ipTime} ${styles.mono}`}>
                          {formatWib(ev.createdAt)}
                        </span>
                      </div>
                      <span className={styles.factValue}>
                        {ev.eventName} on {ev.path}
                        {ev.target ? ` (${ev.target})` : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
