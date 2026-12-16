"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function getSessionId(): string {
  try {
    const key = "aris_track_sid";
    let sid = sessionStorage.getItem(key);
    if (!sid) {
      sid =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID().slice(0, 16)
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem(key, sid);
    }
    return sid;
  } catch {
    return "nosession";
  }
}

function sendTrack(payload: Record<string, unknown>) {
  const body = JSON.stringify(payload);
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon("/api/track", blob)) return;
    }
  } catch {
    // Fallback to fetch below
  }
  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export default function AccessTracker() {
  const pathname = usePathname();
  const enterTimeRef = useRef<number>(0);
  const pathRef = useRef<string>(pathname || "/");

  useEffect(() => {
    const currentPath = pathname || "/";
    pathRef.current = currentPath;

    if (currentPath.startsWith("/access-log")) {
      return;
    }

    const sessionId = getSessionId();
    enterTimeRef.current = Date.now();

    sendTrack({
      eventType: "visit",
      eventName: "page-view",
      path: currentPath,
      referrer: document.referrer || null,
      sessionId,
    });

    const flushDuration = () => {
      if (!enterTimeRef.current) return;
      const elapsed = Date.now() - enterTimeRef.current;
      enterTimeRef.current = 0;
      if (elapsed < 1000) return;
      sendTrack({
        eventType: "duration",
        eventName: "time-on-page",
        path: pathRef.current,
        durationMs: elapsed,
        sessionId,
      });
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        flushDuration();
      } else if (document.visibilityState === "visible") {
        enterTimeRef.current = Date.now();
      }
    };

    const handlePageHide = () => {
      flushDuration();
    };

    const handleClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("[data-umami-event]") as HTMLElement | null;
      if (!el) return;
      const eventName = el.getAttribute("data-umami-event");
      if (!eventName) return;

      const projectAttr = el.getAttribute("data-umami-event-project");
      const href = el.getAttribute("href");
      const target = projectAttr || href || el.textContent?.trim().slice(0, 80) || null;

      sendTrack({
        eventType: "click",
        eventName,
        path: pathRef.current,
        target,
        sessionId,
      });
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", handlePageHide);
    document.addEventListener("click", handleClick, { capture: true });

    return () => {
      flushDuration();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", handlePageHide);
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [pathname]);

  return null;
}
