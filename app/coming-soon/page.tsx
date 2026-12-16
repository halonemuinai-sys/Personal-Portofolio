import type { Metadata } from "next";
import ComingSoonGate from "@/components/ComingSoonGate";
import { sanitizeNextPath } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Coming Soon — Aris Setiyono, S.Kom",
  description:
    "Portfolio of Aris Setiyono, S.Kom — IT Business Partner & IT Manager. Currently in private preview.",
};

export default async function ComingSoonPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = sanitizeNextPath(params?.next);

  return <ComingSoonGate nextPath={nextPath} />;
}
