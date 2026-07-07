"use client";

export default function Footer() {
  return (
    <footer className="bg-[#023c26] py-8 mt-12 no-print">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-100/70">
        <p className="text-emerald-100/70">© 2026 Aris Setiyono, S.Kom. All rights reserved.</p>
        <p className="flex items-center gap-1.5 text-emerald-100/70">
          Designed with <span className="text-rose-400">♥</span> for positive impact
        </p>
      </div>
    </footer>
  );
}
