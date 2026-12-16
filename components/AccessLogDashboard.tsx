"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  RefreshCw,
  LogOut,
  Globe,
  MousePointerClick,
  Clock,
  ShieldCheck,
  ShieldAlert,
  Search,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
  Bot,
  X,
} from "lucide-react";
import type { AccessEventRecord, AccessLogSummary } from "@/lib/access-log";

interface AccessLogDashboardProps {
  initialAuthenticated: boolean;
}

function formatDuration(ms: number | null): string {
  if (ms === null || ms <= 0) return "—";
  const totalSec = Math.round(ms / 1000);
  if (totalSec < 60) return `${totalSec}s`;
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  if (min < 60) return sec > 0 ? `${min}m ${sec}s` : `${min}m`;
  const hr = Math.floor(min / 60);
  const remMin = min % 60;
  return `${hr}h ${remMin}m`;
}

function formatWib(iso: string): string {
  try {
    return new Date(iso).toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  } catch {
    return iso;
  }
}

function DeviceIcon({ device }: { device: string }) {
  if (device === "Mobile") return <Smartphone size={13} className="text-slate-500" />;
  if (device === "Tablet") return <Tablet size={13} className="text-slate-500" />;
  if (device === "Bot/CLI") return <Bot size={13} className="text-amber-600" />;
  return <Monitor size={13} className="text-slate-500" />;
}

function EventBadge({ type }: { type: AccessEventRecord["eventType"] }) {
  const styles: Record<AccessEventRecord["eventType"], { label: string; cls: string }> = {
    visit: { label: "VISIT", cls: "bg-slate-100 text-slate-700 border-slate-200" },
    click: { label: "CLICK", cls: "bg-blue-50 text-blue-700 border-blue-200" },
    duration: { label: "DURATION", cls: "bg-amber-50 text-amber-700 border-amber-200" },
    unlock_success: { label: "UNLOCK OK", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    unlock_failed: { label: "UNLOCK FAIL", cls: "bg-rose-50 text-rose-700 border-rose-200" },
    lock: { label: "LOCKED", cls: "bg-slate-100 text-slate-600 border-slate-200" },
  };
  const meta = styles[type] || { label: type, cls: "bg-slate-100 text-slate-700 border-slate-200" };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider border ${meta.cls}`}>
      {meta.label}
    </span>
  );
}

export default function AccessLogDashboard({ initialAuthenticated }: AccessLogDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [days, setDays] = useState<number>(7);
  const [eventType, setEventType] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  const [events, setEvents] = useState<AccessEventRecord[]>([]);
  const [summary, setSummary] = useState<AccessLogSummary | null>(null);
  const [storage, setStorage] = useState<string>("postgresql");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string>("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 250);
    return () => clearTimeout(t);
  }, [search]);

  const fetchLogs = useCallback(async () => {
    if (!authenticated) return;
    setLoading(true);
    setLoadError("");
    try {
      const params = new URLSearchParams({
        days: String(days),
        type: eventType,
        q: debouncedSearch,
        limit: "250",
      });
      const res = await fetch(`/api/access-log?${params.toString()}`, { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoadError(data?.error || "Failed to load access logs.");
        return;
      }
      setEvents(data.events || []);
      setSummary(data.summary || null);
      setStorage(data.storage || "postgresql");
    } catch {
      setLoadError("Network error while fetching logs.");
    } finally {
      setLoading(false);
    }
  }, [authenticated, days, eventType, debouncedSearch]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setAuthError("Please enter the admin password.");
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
        setAuthError(data?.error || "Incorrect admin password.");
        setAuthLoading(false);
        return;
      }
      setPassword("");
      setAuthenticated(true);
      setAuthLoading(false);
    } catch {
      setAuthError("Connection error.");
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/access-log/auth", { method: "DELETE" });
    setAuthenticated(false);
    setEvents([]);
    setSummary(null);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#f9faf8] flex flex-col justify-between px-6 py-10">
        <header className="max-w-[1100px] w-full mx-auto flex items-center justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/as-logo.png" alt="AS" className="h-7 w-auto object-contain" />
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500">
            Admin Access Log
          </span>
        </header>

        <main className="flex-1 flex items-center justify-center py-12">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#e6eae6] shadow-[0_24px_60px_-24px_rgba(18,34,24,0.14)] p-8 flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#edf3ee] text-[#1f4d32] flex items-center justify-center shrink-0">
                <Lock size={20} />
              </div>
              <div>
                <h1 className="font-outfit text-xl font-bold text-[#151b17]">
                  Access &amp; IP Monitor
                </h1>
                <p className="text-sm text-[#5c645e] mt-1">
                  Enter the private admin password to view visitor IPs, clicks, and session duration.
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="admin-log-password"
                  className="text-[11px] font-bold tracking-[0.12em] text-[#5c645e] uppercase"
                >
                  Admin Password
                </label>
                <div className="relative">
                  <input
                    id="admin-log-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (authError) setAuthError("");
                    }}
                    autoFocus
                    placeholder="Enter admin password..."
                    className="w-full bg-[#f7f8f7] border border-[#dfe3df] focus:border-[#204c31] focus:bg-white rounded-xl pl-4 pr-11 py-3 text-sm text-[#151b17] focus:outline-none focus:ring-2 focus:ring-[#204c31]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-[#204c31] hover:bg-[#173a25] text-white font-semibold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                <span>{authLoading ? "Verifying..." : "Open Access Log"}</span>
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </main>

        <footer className="max-w-[1100px] w-full mx-auto text-center text-xs text-slate-400">
          Private telemetry for arissetiyono.com
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f8f7] text-slate-900">
      {/* Executive Header */}
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-[#023c26] text-white border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="bg-white rounded-lg px-2.5 py-1.5 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/as-logo.png" alt="AS" className="h-5 w-auto object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-outfit text-lg font-bold tracking-tight text-white">
                  Visitor IP &amp; Access Monitor
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                  {storage}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Real-time IP address, click actions, password attempts &amp; duration for arissetiyono.com
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://analytics.arissetiyono.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15 text-white transition-colors"
            >
              <span>Umami Dashboard</span>
              <ExternalLink size={13} />
            </a>
            <button
              type="button"
              onClick={fetchLogs}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-rose-600/80 border border-white/15 text-white transition-colors cursor-pointer"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col gap-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <span>Unique IPs</span>
              <Globe size={15} className="text-emerald-700" />
            </div>
            <p className="font-outfit text-3xl font-bold text-slate-900 mt-2">
              {summary ? summary.uniqueIps : "—"}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {summary ? `${summary.totalVisits} page visits` : "Loading..."}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <span>Tracked Clicks</span>
              <MousePointerClick size={15} className="text-blue-600" />
            </div>
            <p className="font-outfit text-3xl font-bold text-slate-900 mt-2">
              {summary ? summary.totalClicks : "—"}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              WhatsApp, LinkedIn, Email, CV, Projects
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <span>Avg Time on Page</span>
              <Clock size={15} className="text-amber-600" />
            </div>
            <p className="font-outfit text-3xl font-bold text-slate-900 mt-2">
              {summary ? formatDuration(summary.avgDurationMs) : "—"}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Recorded when visitor leaves/switches tab
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <span>Unlock Attempts</span>
              {summary && summary.unlockFailed > 0 ? (
                <ShieldAlert size={15} className="text-rose-600" />
              ) : (
                <ShieldCheck size={15} className="text-emerald-700" />
              )}
            </div>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="font-outfit text-3xl font-bold text-emerald-700">
                {summary ? summary.unlockSuccess : "—"}
              </span>
              <span className="text-xs font-semibold text-slate-400">OK</span>
              <span className="font-outfit text-2xl font-bold text-rose-600">
                {summary ? summary.unlockFailed : "—"}
              </span>
              <span className="text-xs font-semibold text-slate-400">Failed</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Portfolio password gate logs</p>
          </div>
        </div>

        {/* Recent IPs + Top Clicks */}
        {summary && (summary.topIps.length > 0 || summary.topEvents.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-outfit text-sm font-bold text-slate-900">
                  Recent Visitor IPs <span className="text-xs font-normal text-slate-400">(click IP to filter)</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {summary.topIps.map((item) => {
                  const active = search.trim() === item.ip;
                  return (
                    <button
                      key={item.ip}
                      type="button"
                      onClick={() => setSearch(active ? "" : item.ip)}
                      className={`text-left p-3 rounded-lg border transition-all cursor-pointer ${
                        active
                          ? "bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500/30"
                          : "bg-slate-50/70 border-slate-200 hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-slate-900 truncate">
                          {item.ip}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                          {item.count}x
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                        <span>{item.visits}v</span>
                        <span>·</span>
                        <span>{item.clicks}c</span>
                        <span>·</span>
                        <span>{formatDuration(item.totalDurationMs)}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Last: {formatWib(item.lastSeen)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
              <h2 className="font-outfit text-sm font-bold text-slate-900 mb-3">
                Top Clicked Actions
              </h2>
              {summary.topEvents.length === 0 ? (
                <p className="text-xs text-slate-400">No clicks recorded in this period.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {summary.topEvents.map((ev) => (
                    <button
                      key={ev.name}
                      type="button"
                      onClick={() => {
                        setEventType("click");
                        setSearch(ev.name);
                      }}
                      className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200/80 transition-colors cursor-pointer"
                    >
                      <span className="font-medium text-slate-700 truncate">{ev.name}</span>
                      <span className="font-bold text-blue-700 ml-2">{ev.count}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search IP, path, click event, browser..."
              className="w-full pl-9 pr-8 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-600"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "visit", label: "Visits" },
              { id: "click", label: "Clicks" },
              { id: "unlock", label: "Unlocks" },
              { id: "duration", label: "Duration" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setEventType(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  eventType === tab.id
                    ? "bg-[#023c26] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}

            <select
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 bg-white cursor-pointer focus:outline-none focus:border-emerald-600"
            >
              <option value={1}>Last 24 hours</option>
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={0}>All time</option>
            </select>
          </div>
        </div>

        {loadError && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium px-4 py-3 rounded-xl">
            {loadError}
          </div>
        )}

        {/* Activity Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4 whitespace-nowrap">Time (WIB)</th>
                  <th className="py-3 px-4 whitespace-nowrap">IP Address</th>
                  <th className="py-3 px-4 whitespace-nowrap">Type</th>
                  <th className="py-3 px-4 whitespace-nowrap">Action / Event</th>
                  <th className="py-3 px-4 whitespace-nowrap">Page / Target</th>
                  <th className="py-3 px-4 whitespace-nowrap">Duration</th>
                  <th className="py-3 px-4 whitespace-nowrap">Device / Browser</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {events.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-slate-400">
                      {loading ? "Loading access logs..." : "No access events recorded yet for this filter."}
                    </td>
                  </tr>
                ) : (
                  events.map((ev) => (
                    <tr key={ev.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4 whitespace-nowrap text-slate-600 font-mono text-[11px]">
                        {formatWib(ev.createdAt)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSearch(ev.ip)}
                          className="font-mono font-bold text-slate-900 hover:text-emerald-700 hover:underline cursor-pointer"
                          title="Filter by this IP"
                        >
                          {ev.ip}
                        </button>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <EventBadge type={ev.eventType} />
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                        {ev.eventName}
                      </td>
                      <td className="py-3 px-4 text-slate-600 max-w-[260px] truncate" title={ev.target || ev.path}>
                        <span className="font-mono text-[11px] text-slate-500">{ev.path}</span>
                        {ev.target && (
                          <span className="ml-1.5 text-slate-800 font-medium">→ {ev.target}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap font-mono text-slate-700">
                        {formatDuration(ev.durationMs)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5 text-slate-600" title={ev.userAgent}>
                          <DeviceIcon device={ev.device} />
                          <span>
                            {ev.browser} · {ev.os}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
