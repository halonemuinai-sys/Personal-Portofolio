import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ADMIN_LOG_COOKIE_NAME, isValidAdminLogCookie } from "@/lib/auth";
import AccessLogDashboard from "@/components/AccessLogDashboard";

export const metadata: Metadata = {
  title: "Access & IP Monitor — Aris Setiyono",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AccessLogPage() {
  const cookieStore = await cookies();
  const isAdmin = await isValidAdminLogCookie(cookieStore.get(ADMIN_LOG_COOKIE_NAME)?.value);

  return <AccessLogDashboard initialAuthenticated={isAdmin} />;
}
