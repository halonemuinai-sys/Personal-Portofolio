"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function Footer() {
  const router = useRouter();
  const [locking, setLocking] = useState(false);

  const handleLock = async () => {
    setLocking(true);
    try {
      await fetch("/api/auth", { method: "DELETE" });
      router.replace("/coming-soon");
      router.refresh();
    } catch {
      setLocking(false);
    }
  };

  return (
    <footer className="bg-[#023c26] py-8 mt-12 no-print">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-100/70">
        <p className="text-emerald-100/70">© 2026 Aris Setiyono, S.Kom. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <p className="flex items-center gap-1.5 text-emerald-100/70">
            Designed with <span className="text-rose-400">♥</span> for positive impact
          </p>
          <button
            type="button"
            onClick={handleLock}
            disabled={locking}
            title="Lock portfolio and return to Coming Soon page"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-emerald-100/20 text-emerald-100/80 hover:text-white hover:border-emerald-100/40 hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50"
          >
            <Lock size={12} />
            <span>{locking ? "Locking..." : "Lock"}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
