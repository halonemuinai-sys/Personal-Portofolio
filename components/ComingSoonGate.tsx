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
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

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
      setError("Please enter your password.");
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
        trackEvent("portfolio-unlock-failed");
        setError(data?.error || "Incorrect password. Please try again.");
        setShakeKey((k) => k + 1);
        setLoading(false);
        return;
      }

      trackEvent("portfolio-unlock-success");
      router.replace(nextPath);
      router.refresh();
    } catch {
      setError("Connection error. Please try again.");
      setShakeKey((k) => k + 1);
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#f9faf8] text-[#171c19]">
      {/* Subtle architectural grid on the right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%] opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(31, 77, 50, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 77, 50, 0.045) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 75% 75% at 72% 52%, black 25%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 75% at 72% 52%, black 25%, transparent 80%)",
        }}
      />

      {/* Delicate sweeping architectural arc behind card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        fill="none"
        className="pointer-events-none absolute right-[-220px] top-[6%] w-[780px] h-[780px] lg:w-[920px] lg:h-[920px] opacity-80"
      >
        <circle
          cx="450"
          cy="450"
          r="390"
          stroke="#dde3de"
          strokeWidth="1.25"
        />
      </svg>

      {/* Top minimal header */}
      <header className="relative z-10 max-w-[1160px] w-full mx-auto px-6 sm:px-10 pt-8 sm:pt-10 flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/as-logo.png"
          alt="Aris Setiyono Logo"
          className="h-7 sm:h-8 w-auto object-contain select-none"
        />

        <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#2c332e]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#204c31] opacity-40" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#204c31]" />
          </span>
          <span>Portfolio Update</span>
        </div>
      </header>

      {/* Main editorial two-column layout */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 sm:px-10 py-14">
        <div className="max-w-[1080px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Identity + Editorial Serif Headline + Minimal Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            {/* Profile identity row */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-[#dce1dd] bg-[#eaedea] shrink-0 shadow-2xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpg"
                  alt="Aris Setiyono"
                  className="w-full h-full object-cover object-top scale-105"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-outfit text-[17px] sm:text-lg font-bold text-[#151b17] leading-tight">
                  Aris Setiyono, S.Kom
                </span>
                <span className="text-sm font-medium text-[#2f5b3f] mt-0.5">
                  IT Business Partner &amp; IT Manager
                </span>
              </div>
            </div>

            {/* Serif Display Headline + Description */}
            <div className="flex flex-col gap-5">
              <h1 className="font-playfair text-[52px] sm:text-[68px] md:text-[76px] font-bold leading-[1.03] tracking-[-0.02em] text-[#151b17]">
                Building
                <span className="block text-[#1f4d32]">what&rsquo;s next.</span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#4b534e] leading-relaxed max-w-[460px] font-normal">
                This portfolio is currently being refined. Private access is
                available for partners, recruiters, and stakeholders.
              </p>
            </div>

            {/* Clean inline contact links */}
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-1">
              <a
                href="mailto:csv.ares@gmail.com"
                data-umami-event="coming-soon-email"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2c332e] hover:text-[#1f4d32] transition-colors"
              >
                <Mail size={16} strokeWidth={1.75} className="text-[#204c31]" />
                <span>csv.ares@gmail.com</span>
              </a>

              <a
                href="https://wa.me/6285155140987"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="coming-soon-whatsapp"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2c332e] hover:text-[#1f4d32] transition-colors"
              >
                <MessageCircle
                  size={16}
                  strokeWidth={1.75}
                  className="text-[#204c31]"
                />
                <span>WhatsApp</span>
              </a>

              <a
                href="https://www.linkedin.com/in/aris-setiyono-68037016a/"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="coming-soon-linkedin"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2c332e] hover:text-[#1f4d32] transition-colors"
              >
                <span className="w-[17px] h-[17px] rounded-[3px] border border-[#204c31] text-[#204c31] text-[10px] font-bold flex items-center justify-center leading-none">
                  in
                </span>
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Clean Elevated Access Card */}
          <motion.div
            key={shakeKey}
            initial={shakeKey === 0 ? { opacity: 0, y: 18 } : { x: 0 }}
            animate={
              shakeKey === 0
                ? { opacity: 1, y: 0 }
                : { x: [0, -8, 8, -6, 6, -3, 3, 0] }
            }
            transition={{
              duration: shakeKey === 0 ? 0.5 : 0.4,
              delay: shakeKey === 0 ? 0.08 : 0,
            }}
            className="lg:col-span-5"
          >
            <div className="bg-white rounded-2xl border border-[#e6eae6] shadow-[0_24px_60px_-24px_rgba(18,34,24,0.14)] p-7 sm:p-9 flex flex-col gap-6">
              {/* Card Header */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#edf3ee] text-[#1f4d32] flex items-center justify-center shrink-0">
                  <Lock size={20} strokeWidth={1.8} />
                </div>
                <div className="flex flex-col">
                  <h2 className="font-outfit text-xl font-bold text-[#151b17] leading-tight">
                    Portfolio Access
                  </h2>
                  <p className="text-sm text-[#5c645e] mt-1 leading-snug">
                    Enter your password to unlock the full portfolio.
                  </p>
                </div>
              </div>

              {/* Password Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="portfolio-password"
                    className="text-[11px] font-bold tracking-[0.12em] text-[#5c645e] uppercase"
                  >
                    Access Password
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
                      placeholder="Enter password..."
                      disabled={loading}
                      className={`w-full bg-[#f7f8f7] border rounded-xl pl-4 pr-11 py-3.5 text-sm text-[#151b17] placeholder-[#8c948e] focus:outline-none focus:ring-2 transition-all ${
                        error
                          ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                          : "border-[#dfe3df] focus:border-[#204c31] focus:ring-[#204c31]/15 focus:bg-white"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#7b847e] hover:text-[#151b17] transition-colors cursor-pointer"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200/80 px-3.5 py-2.5 rounded-xl">
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#204c31] hover:bg-[#173a25] active:bg-[#13301e] text-white font-semibold py-3.5 px-5 rounded-xl text-sm transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer mt-1"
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
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <span>Unlock Portfolio</span>
                      <ArrowRight size={16} strokeWidth={2} />
                    </>
                  )}
                </button>
              </form>

              {/* Card Footer */}
              <div className="flex items-center gap-2.5 pt-5 border-t border-[#eef1ee] text-xs text-[#6e7670]">
                <ShieldCheck
                  size={15}
                  strokeWidth={1.8}
                  className="text-[#204c31] shrink-0"
                />
                <span>Secured server-side access. Session active for 7 days.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bottom hairline footer */}
      <footer className="relative z-10 w-full border-t border-[#e8ebe7]">
        <div className="max-w-[1160px] w-full mx-auto px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6e7670]">
          <p className="text-[#6e7670]">
            © 2026 Aris Setiyono, S.Kom. All rights reserved.
          </p>
          <p className="text-[#6e7670]">Tangerang &amp; Bekasi, Indonesia</p>
        </div>
      </footer>
    </div>
  );
}
