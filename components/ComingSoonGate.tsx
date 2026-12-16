"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Mail,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
  Sparkles,
} from "lucide-react";

interface ComingSoonGateProps {
  nextPath: string;
}

export default function ComingSoonGate({ nextPath }: ComingSoonGateProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Masukkan password terlebih dahulu.");
      setShakeKey((k) => k + 1);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data?.error || "Password salah. Silakan coba lagi.");
        setShakeKey((k) => k + 1);
        setLoading(false);
        return;
      }

      router.replace(nextPath);
      router.refresh();
    } catch {
      setError("Terjadi gangguan koneksi. Silakan coba kembali.");
      setShakeKey((k) => k + 1);
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#fbfcfd]">
      {/* Ambient glows matching original portfolio */}
      <div className="bg-glow-gold -top-24 -left-24" />
      <div className="bg-glow-emerald -bottom-24 -right-24" />

      {/* Top minimal bar */}
      <header className="relative z-10 max-w-[1100px] w-full mx-auto px-6 pt-8 flex items-center justify-between">
        <span className="font-outfit text-2xl font-bold tracking-tight text-slate-900">
          AS<span className="text-emerald-600">.</span>
        </span>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-500/20 text-xs font-bold text-emerald-700 tracking-wider uppercase font-outfit">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          Coming Soon
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-[1000px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Identity & Coming Soon Message */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Avatar + Identity */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-600/20 shadow-md shrink-0 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpg"
                  alt="Aris Setiyono"
                  className="w-full h-full object-cover object-top scale-105"
                />
              </div>
              <div>
                <p className="font-outfit text-lg font-bold text-slate-900 leading-tight">
                  Aris Setiyono<span className="text-slate-500 font-semibold">, S.Kom</span>
                </p>
                <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mt-0.5">
                  IT Business Partner &amp; IT Manager
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase tracking-widest font-outfit">
                <Sparkles size={13} />
                Portfolio Refresh in Progress
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-outfit leading-[1.15]">
                Something Refined is{" "}
                <span className="text-emerald-700">Coming Soon.</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                Halaman portofolio ini sedang dalam tahap penyempurnaan. Akses penuh saat ini dibuka secara terbatas untuk rekanan, recruiter, dan stakeholder yang memiliki kode akses.
              </p>
            </div>

            {/* Direct contact row for requesting access */}
            <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-200/80">
              <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">
                Butuh akses atau ingin berdiskusi?
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:csv.ares@gmail.com"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-emerald-500/40 hover:text-emerald-700 transition-all shadow-2xs"
                >
                  <Mail size={14} className="text-emerald-700" />
                  csv.ares@gmail.com
                </a>
                <a
                  href="https://wa.me/6285155140987"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-emerald-500/40 hover:text-emerald-700 transition-all shadow-2xs"
                >
                  <MessageCircle size={14} className="text-emerald-600" />
                  WhatsApp
                </a>
                <a
                  href="https://www.linkedin.com/in/aris-setiyono-68037016a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0A66C2]/40 hover:text-[#0A66C2] transition-all shadow-2xs"
                >
                  <span className="w-4 h-4 rounded bg-[#0A66C2] text-white text-[10px] font-bold flex items-center justify-center">
                    in
                  </span>
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Password Gate Card */}
          <motion.div
            key={shakeKey}
            initial={shakeKey === 0 ? { opacity: 0, y: 20 } : { x: 0 }}
            animate={
              shakeKey === 0
                ? { opacity: 1, y: 0 }
                : { x: [0, -8, 8, -6, 6, -3, 3, 0] }
            }
            transition={{ duration: shakeKey === 0 ? 0.55 : 0.4, delay: shakeKey === 0 ? 0.1 : 0 }}
            className="lg:col-span-5"
          >
            <div className="glass-card !p-7 sm:!p-8 flex flex-col gap-6 relative overflow-hidden">
              {/* Top subtle emerald accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#023c26] via-emerald-600 to-amber-500" />

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-500/20 text-emerald-700 flex items-center justify-center shrink-0">
                  <Lock size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 font-outfit">
                    Akses Portofolio
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Masukkan password untuk membuka portofolio lengkap Aris Setiyono.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="portfolio-password"
                    className="text-4xs font-bold text-slate-500 uppercase tracking-widest"
                  >
                    Password Akses
                  </label>
                  <div className="relative">
                    <input
                      id="portfolio-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                      }}
                      autoFocus
                      autoComplete="current-password"
                      placeholder="Masukkan password..."
                      disabled={loading}
                      className={`w-full bg-slate-50/70 border rounded-lg pl-4 pr-11 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        error
                          ? "border-rose-400 focus:ring-rose-500/25 focus:border-rose-500"
                          : "border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/20"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                      aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200/80 px-3.5 py-2.5 rounded-lg">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#023c26] hover:bg-emerald-950 text-white font-semibold py-3.5 px-5 rounded-lg text-sm transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Memverifikasi...</span>
                    </>
                  ) : (
                    <>
                      <span>Buka Portofolio</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center gap-2 pt-4 border-t border-slate-100 text-4xs text-slate-400">
                <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                <span>Protected by server-side access gate · Sesi aktif 7 hari</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-[1100px] w-full mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 border-t border-slate-200/60">
        <p className="text-slate-400">© 2026 Aris Setiyono, S.Kom. All rights reserved.</p>
        <p className="text-slate-400">Tangerang &amp; Bekasi, Indonesia</p>
      </footer>
    </div>
  );
}
