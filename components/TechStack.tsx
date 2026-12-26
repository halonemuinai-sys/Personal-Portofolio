"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShoppingBag,
  Code2,
  Database,
  Server,
  ShieldCheck,
  Sparkles,
  BarChart3,
  PieChart,
  LineChart,
  CreditCard,
  Layers,
  Router,
  Shield,
  Terminal,
  Cloud,
  Box,
  Wind,
  type LucideIcon,
} from "lucide-react";

interface TechItem {
  name: string;
  sub?: string;
  logo: ReactNode;
}

interface TechCategory {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  items: TechItem[];
}

function BrandBadge({
  bg,
  color = "text-white",
  children,
}: {
  bg: string;
  color?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs ${bg} ${color}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

const categories: TechCategory[] = [
  {
    title: "ERP & Commerce",
    subtitle: "Multi-brand retail operations & storefronts",
    icon: ShoppingBag,
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-200/80",
    items: [
      {
        name: "Oracle NetSuite",
        sub: "Core ERP",
        logo: (
          <BrandBadge bg="bg-[#1b365d]">
            <span className="font-outfit font-extrabold text-[11px] tracking-tighter">NS</span>
          </BrandBadge>
        ),
      },
      {
        name: "Shopify",
        sub: "Headless API",
        logo: (
          <BrandBadge bg="bg-[#95bf47]">
            <ShoppingBag size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Retailsoft",
        sub: "POS & Retail",
        logo: (
          <BrandBadge bg="bg-slate-900" color="text-amber-400">
            <span className="font-outfit font-extrabold text-xs">R</span>
          </BrandBadge>
        ),
      },
      {
        name: "Ginee ERP",
        sub: "Omnichannel",
        logo: (
          <BrandBadge bg="bg-[#f97316]">
            <span className="font-outfit font-extrabold text-xs">G</span>
          </BrandBadge>
        ),
      },
      {
        name: "Sanity CMS",
        sub: "Editorial",
        logo: (
          <BrandBadge bg="bg-[#f03e2f]">
            <span className="font-outfit font-extrabold text-xs">S</span>
          </BrandBadge>
        ),
      },
      {
        name: "Midtrans",
        sub: "Payments",
        logo: (
          <BrandBadge bg="bg-[#002855]" color="text-sky-300">
            <CreditCard size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
    ],
  },
  {
    title: "Frontend & Mobile",
    subtitle: "Web dashboards & native clienteling apps",
    icon: Code2,
    accentBg: "bg-sky-50",
    accentText: "text-sky-700",
    accentBorder: "border-sky-200/80",
    items: [
      {
        name: "Next.js",
        sub: "App Router",
        logo: (
          <BrandBadge bg="bg-slate-950">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M7 17V7l10.5 13.5M17 7v6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "React",
        sub: "UI Library",
        logo: (
          <BrandBadge bg="bg-sky-50 border border-sky-200" color="text-sky-500">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="2" fill="currentColor" />
              <ellipse cx="12" cy="12" rx="9" ry="3.8" />
              <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "Flutter",
        sub: "iOS & Android",
        logo: (
          <BrandBadge bg="bg-sky-500">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.3 2L4 12.3l3.1 3.1L20.5 2h-6.2zm0 9.4l-5.7 5.7 5.7 5.7h6.2l-5.7-5.7 5.7-5.7h-6.2z" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "Tailwind CSS",
        sub: "Design Tokens",
        logo: (
          <BrandBadge bg="bg-[#06b6d4]">
            <Wind size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "TypeScript",
        sub: "Type Safety",
        logo: (
          <BrandBadge bg="bg-[#3178c6]">
            <span className="font-outfit font-extrabold text-[11px]">TS</span>
          </BrandBadge>
        ),
      },
      {
        name: "AppSheet",
        sub: "Rapid CRM",
        logo: (
          <BrandBadge bg="bg-[#1a73e8]">
            <Layers size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
    ],
  },
  {
    title: "Backend & APIs",
    subtitle: "Services, sync pipelines & webhooks",
    icon: Server,
    accentBg: "bg-slate-100",
    accentText: "text-slate-700",
    accentBorder: "border-slate-200/80",
    items: [
      {
        name: "NestJS",
        sub: "Enterprise API",
        logo: (
          <BrandBadge bg="bg-[#e0234e]">
            <span className="font-outfit font-extrabold text-[11px]">N</span>
          </BrandBadge>
        ),
      },
      {
        name: "Express.js",
        sub: "Node REST",
        logo: (
          <BrandBadge bg="bg-slate-800">
            <span className="font-outfit font-bold text-[10px]">Ex</span>
          </BrandBadge>
        ),
      },
      {
        name: "Laravel",
        sub: "PHP Backend",
        logo: (
          <BrandBadge bg="bg-[#ff2d20]">
            <span className="font-outfit font-extrabold text-xs">L</span>
          </BrandBadge>
        ),
      },
      {
        name: "Python",
        sub: "Automation",
        logo: (
          <BrandBadge bg="bg-[#3776ab]" color="text-amber-300">
            <span className="font-outfit font-extrabold text-[11px]">Py</span>
          </BrandBadge>
        ),
      },
      {
        name: "Prisma ORM",
        sub: "Schema Layer",
        logo: (
          <BrandBadge bg="bg-[#0c344b]">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 3L4 19l8 2 8-2L12 3z" strokeLinejoin="round" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "REST & Webhooks",
        sub: "Integrations",
        logo: (
          <BrandBadge bg="bg-emerald-600">
            <Terminal size={13} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
    ],
  },
  {
    title: "Database & BI Analytics",
    subtitle: "Warehousing, forecasting & live KPIs",
    icon: Database,
    accentBg: "bg-amber-50",
    accentText: "text-amber-700",
    accentBorder: "border-amber-200/80",
    items: [
      {
        name: "PostgreSQL",
        sub: "Primary DB",
        logo: (
          <BrandBadge bg="bg-[#336791]">
            <Database size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Supabase",
        sub: "Realtime DB",
        logo: (
          <BrandBadge bg="bg-[#3ecf8e]" color="text-slate-950">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "Power BI",
        sub: "Exec Reports",
        logo: (
          <BrandBadge bg="bg-[#f2c811]" color="text-slate-950">
            <BarChart3 size={14} strokeWidth={2.3} />
          </BrandBadge>
        ),
      },
      {
        name: "Looker Studio",
        sub: "Live Dashboards",
        logo: (
          <BrandBadge bg="bg-[#4285f4]">
            <PieChart size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Recharts",
        sub: "Data Viz",
        logo: (
          <BrandBadge bg="bg-teal-600">
            <LineChart size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Umami",
        sub: "Web Telemetry",
        logo: (
          <BrandBadge bg="bg-slate-900">
            <span className="font-outfit font-extrabold text-xs">U</span>
          </BrandBadge>
        ),
      },
    ],
  },
  {
    title: "Cloud, Infra & Security",
    subtitle: "Virtualization, edge proxy & perimeter",
    icon: ShieldCheck,
    accentBg: "bg-teal-50",
    accentText: "text-teal-700",
    accentBorder: "border-teal-200/80",
    items: [
      {
        name: "Docker",
        sub: "Containers",
        logo: (
          <BrandBadge bg="bg-[#2496ed]">
            <Box size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Proxmox VE",
        sub: "On-Prem VM",
        logo: (
          <BrandBadge bg="bg-[#e57000]">
            <span className="font-outfit font-extrabold text-xs">P</span>
          </BrandBadge>
        ),
      },
      {
        name: "Cloudflare",
        sub: "Edge & DNS",
        logo: (
          <BrandBadge bg="bg-[#f38020]">
            <Cloud size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Vercel",
        sub: "Deployment",
        logo: (
          <BrandBadge bg="bg-black">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3L2 20h20L12 3z" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "MikroTik",
        sub: "Routing & VPN",
        logo: (
          <BrandBadge bg="bg-[#293239]">
            <Router size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Fortinet",
        sub: "Firewall",
        logo: (
          <BrandBadge bg="bg-[#ee3124]">
            <Shield size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
    ],
  },
  {
    title: "AI & Automation",
    subtitle: "Agentic engineering & workflow leverage",
    icon: Sparkles,
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-200/80",
    items: [
      {
        name: "Claude",
        sub: "Anthropic",
        logo: (
          <BrandBadge bg="bg-[#d97757]">
            <Sparkles size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Gemini",
        sub: "Google AI",
        logo: (
          <BrandBadge bg="bg-[#1a73e8]">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "ChatGPT",
        sub: "OpenAI",
        logo: (
          <BrandBadge bg="bg-[#10a37f]">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
              <circle cx="12" cy="12" r="7" />
              <path d="M12 5v14M5 12h14" />
            </svg>
          </BrandBadge>
        ),
      },
      {
        name: "GitHub Actions",
        sub: "CI / CD",
        logo: (
          <BrandBadge bg="bg-slate-900">
            <span className="font-outfit font-bold text-[10px]">GH</span>
          </BrandBadge>
        ),
      },
      {
        name: "Traefik & Coolify",
        sub: "Auto SSL",
        logo: (
          <BrandBadge bg="bg-[#24a1c1]">
            <Server size={14} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
      {
        name: "Prompt Systems",
        sub: "Agent Skills",
        logo: (
          <BrandBadge bg="bg-slate-700">
            <Terminal size={13} strokeWidth={2.2} />
          </BrandBadge>
        ),
      },
    ],
  },
];

export default function TechStack() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="tech-stack" className="section-container border-t border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-outfit">
            Tech Stack <span className="text-emerald-700">&amp; Tools.</span>
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
            Platforms, frameworks, and infrastructure I actively use across retail operations, ERP integrations, and internal products.
          </p>
        </div>

        <span className="text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-full w-fit shrink-0">
          6 Domains · 36 Technologies
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat, idx) => {
          const CatIcon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : idx * 0.05 }}
              className="glass-card !p-5 flex flex-col gap-4 hover:border-emerald-500/30 transition-all"
            >
              {/* Category Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${cat.accentBg} ${cat.accentText} ${cat.accentBorder}`}
                  >
                    <CatIcon size={15} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 font-outfit leading-tight">
                      {cat.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-snug mt-0.5 truncate">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* 2-Column Logo Tile Grid */}
              <div className="grid grid-cols-2 gap-2">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:bg-white hover:border-emerald-500/35 hover:shadow-2xs transition-all min-w-0"
                  >
                    {item.logo}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 leading-tight truncate">
                        {item.name}
                      </p>
                      {item.sub && (
                        <p className="text-[10px] text-slate-400 leading-tight mt-0.5 truncate">
                          {item.sub}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
