"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import CountUp from "@/components/CountUp";
import {
  Briefcase,
  TrendingUp,
  User,
  Building2,
  UtensilsCrossed,
  Clapperboard,
  Gem,
  Layers,
  Code2,
  Target,
  CheckCircle2,
  Server,
  Database,
  Grid3x3,
  HardDrive,
  Router,
  ShieldCheck,
  Monitor,
  FileSpreadsheet,
  Network,
  Projector,
  Volume2,
  Disc,
  Film,
  Camera,
  FingerprintPattern,
  DoorOpen,
  Cloud,
  Gamepad2,
  LifeBuoy,
  Globe,
  CreditCard,
  ShoppingCart,
  Mail,
  MessageCircle,
  Sheet,
  Star,
  type LucideIcon,
} from "lucide-react";

interface TechItem {
  label: string;
  icon: LucideIcon;
}

type StatAccent = "emerald" | "amber" | "blue" | "violet" | "rose" | "cyan";

const statAccent: Record<StatAccent, { icon: string; iconBg: string; border: string; glow: string; line: string; value: string }> = {
  emerald: { icon: "text-emerald-600", iconBg: "bg-emerald-50", border: "border-emerald-500/20", glow: "16, 185, 129", line: "bg-emerald-500", value: "text-emerald-700" },
  amber: { icon: "text-amber-600", iconBg: "bg-amber-50", border: "border-amber-500/20", glow: "245, 158, 11", line: "bg-amber-500", value: "text-amber-700" },
  blue: { icon: "text-blue-600", iconBg: "bg-blue-50", border: "border-blue-500/20", glow: "59, 130, 246", line: "bg-blue-500", value: "text-blue-700" },
  violet: { icon: "text-violet-600", iconBg: "bg-violet-50", border: "border-violet-500/20", glow: "167, 139, 250", line: "bg-violet-500", value: "text-violet-700" },
  rose: { icon: "text-rose-600", iconBg: "bg-rose-50", border: "border-rose-500/20", glow: "244, 63, 94", line: "bg-rose-500", value: "text-rose-700" },
  cyan: { icon: "text-cyan-600", iconBg: "bg-cyan-50", border: "border-cyan-500/20", glow: "34, 211, 238", line: "bg-cyan-500", value: "text-cyan-700" },
};

const stats: { icon: LucideIcon; value: string; label: string; accent: StatAccent }[] = [
  { icon: Briefcase, value: "9+", label: "Years Experience", accent: "emerald" },
  { icon: Gem, value: "8", label: "Luxury Brands", accent: "amber" },
  { icon: Layers, value: "3", label: "ERP Implementations", accent: "blue" },
  { icon: Code2, value: "16+", label: "Internal Applications", accent: "violet" },
  { icon: Target, value: "100%", label: "Project Delivery Track Record", accent: "rose" },
  { icon: Building2, value: "Multi", label: "Company & Entity", accent: "cyan" },
];

const timeline: { id: string; company: string; role: string; period: string; icon: LucideIcon; current: boolean }[] = [
  { id: "biz-partner", company: "Holding MRA Group", role: "IT Business Partner", period: "Aug 2025 – Present", icon: Briefcase, current: true },
  { id: "it-manager", company: "Holding MRA Group", role: "IT Manager", period: "Jan 2024 – Jul 2025", icon: TrendingUp, current: false },
  { id: "it-asst-mra", company: "Holding MRA Group", role: "IT Assistant Manager", period: "Feb 2023 – Dec 2023", icon: User, current: false },
  { id: "penta", company: "Penta Ocean Construction Co., Ltd", role: "IT Assistant Manager", period: "Apr 2019 – Feb 2023", icon: Building2, current: false },
  { id: "quick", company: "PT. Quick Chicken Indonesia", role: "IT Senior Staff", period: "2018 – 2019", icon: UtensilsCrossed, current: false },
  { id: "cgv", company: "PT. Graha Layar Prima, Tbk (CGV Cinemas)", role: "IT Staff & Movie Engineer", period: "2017", icon: Clapperboard, current: false },
  { id: "travian", company: "Travian Indonesia", role: "E-commerce Specialist", period: "Aug 2010 – Dec 2013", icon: Gamepad2, current: false },
  { id: "tifico", company: "PT Tifico Fiber Indonesia, Tbk", role: "IT Support Staff", period: "Oct 2009 – Dec 2009", icon: LifeBuoy, current: false },
];

const focusAreas = [
  "Digital Transformation",
  "ERP Strategy (NetSuite)",
  "AI & Automation Strategy",
  "Omnichannel & CRM",
  "IT Governance & Compliance",
  "Executive Partnership",
];

const itBusinessPartnerAchievements = [
  "Elevated from IT Manager to IT Business Partner, reporting to COO — shifting focus from operations to strategic technology advisory across Bvlgari, Omega (Watch), and Wiggle Wiggle",
  "Partnered directly with brand principals and senior management to align IT investments with brand identity, customer experience standards, and global luxury retail requirements",
  "Currently leading NetSuite ERP implementation — overseeing requirements, vendor coordination, and phased rollout across entities to modernise financial and operational processes",
  "Developed and managed a cross-brand IT roadmap — prioritising ERP optimisation, CRM maturity, omnichannel integration, and customer engagement platforms",
  "Directed vendor strategy and contract governance for technology partners, ensuring accountability, cost value, and alignment with business growth objectives",
  "Exploring and identifying AI use cases across retail operations — including automation and data intelligence tools to support better decision-making and operational efficiency",
  "Independently built and deployed internal web-based applications — including a task management platform, document management system (Legal, GA, Compliance), and an endpoint asset monitoring tool — currently live and in active use across the organisation",
  "Owned IT due diligence for all store openings, pop-up activations, and renovations — ensuring network, POS, security, and system integration met global brand standards pre-launch",
  "Served as the primary bridge between business units (Retail, Finance, Marketing, Legal) and technology — translating strategic intent into executable IT initiatives",
];

const itManagerAchievements = [
  "Directed full-scope IT operations across multi-company, multi-brand retail entities under Holding MRA Group — spanning infrastructure, applications, security, and service delivery",
  "Led end-to-end Retailsoft ERP implementation: requirements definition, vendor coordination, data migration, UAT, and go-live — ensuring on-time delivery with minimal operational disruption",
  "Managed and mentored internal IT team and external vendors, maintaining SLA compliance, system stability, and continuity of store operations",
  "Owned annual IT budgeting — forecasting, procurement, vendor negotiation, and cost optimization — balancing investment value against operational efficiency",
  "Spearheaded CRM rollout and WhatsApp Business integration to elevate customer engagement and enable data-driven sales strategies across brands",
  "Ensured IT compliance with legal, data privacy, and licensing requirements; established governance standards across all retail entities",
  "Served as primary escalation point for critical IT issues affecting store operations and revenue continuity",
];

const itManagerTech: TechItem[] = [
  { label: "Retailsoft (ERP)", icon: Server },
  { label: "AppSheet (CRM)", icon: Sheet },
  { label: "WhatsApp Business", icon: MessageCircle },
  { label: "Windows Server", icon: Monitor },
  { label: "Microsoft 365", icon: Grid3x3 },
];

const itAssistantAchievements = [
  "Joined Holding MRA Group as IT Assistant Manager — taking ownership of daily IT operations across infrastructure, applications, and user support for multi-brand luxury retail entities",
  "Played a key role in the initial ERP (Retailsoft) and CRM rollout — leading data preparation, system configuration support, cross-department coordination, and end-user training",
  "Acted as primary liaison between business users, external vendors, and the IT team — ensuring issues were resolved efficiently and project timelines were maintained",
  "Established and enforced IT asset management practices — maintaining hardware and software inventory with full visibility across entities and compliance with company standards",
  "Drove process improvement by documenting IT procedures, standardising workflows, and reducing recurring incidents through structured troubleshooting protocols",
  "Contributed to IT governance foundations including software licensing compliance, access control management, and internal audit preparation",
];

const itAssistantTech: TechItem[] = [
  { label: "Retailsoft (ERP)", icon: Server },
  { label: "AppSheet (CRM)", icon: Sheet },
  { label: "Windows Server", icon: Monitor },
  { label: "Microsoft 365", icon: Grid3x3 },
];

const earlierRoles: {
  id: string;
  title: string;
  company: string;
  period: string;
  description?: string;
  achievements: ReactNode[];
  techStack: TechItem[];
  logo?: string;
}[] = [
  {
    id: "penta",
    logo: "/logos/penta-ocean.svg",
    title: "IT Assistant Manager",
    company: "Penta Ocean Construction Co., Ltd",
    period: "Apr 2019 – Feb 2023",
    achievements: [
      <>
        Managed end-to-end IT project lifecycle — from initiation and planning through execution and go-live — across multiple project locations including{" "}
        <strong className="font-bold text-slate-800">Jakarta HQ, Patimban Port (4 offices, 5 accommodations), Cilegon Asahimas, and Deltamas</strong>
      </>,
      "Accountable for full day-to-day IT infrastructure operations: data center, network, security, hosting, backup monitoring, email & collaboration, audit, budgeting, risk, and compliance across all sites",
      "Led a team of 3 IT staff — overseeing daily planning, task delegation, and performance reporting to management",
      "Managed office migrations and new office setups on project sites, ensuring infrastructure readiness aligned with project timelines and budget",
      "Conducted testing and analysis of all network infrastructure components across offices and accommodations — including Mikrotik, Fortinet, NAS Synology, VMware, servers, CCTV, access door, fingerprint, and attendance systems",
      "Administered KDDI Cloud Inventory (KCI) to monitor and control IT asset activity across all computers and devices organisation-wide",
      "Produced weekly IT security summaries and monthly threat-research reports — proactively identifying new risks and communicating findings to users and management",
    ],
    techStack: [
      { label: "MikroTik", icon: Router },
      { label: "Fortinet", icon: ShieldCheck },
      { label: "Synology", icon: HardDrive },
      { label: "VMware", icon: Server },
      { label: "CCTV", icon: Camera },
      { label: "Access & Fingerprint", icon: FingerprintPattern },
      { label: "Access Door", icon: DoorOpen },
      { label: "KDDI Cloud (KCI)", icon: Cloud },
    ],
  },
  {
    id: "quick",
    logo: "/logos/quick-chicken.png",
    title: "IT Senior Staff",
    company: "PT. Quick Chicken Indonesia",
    period: "2018 – 2019",
    achievements: [
      "Monitored and maintained computer systems, hardware, software, and networking infrastructure",
      "Installed and configured computer and network devices across store locations",
      "Managed POS systems and maintained IT hardware & software inventory",
      "Handled store database management and remote system updates (Quarion)",
    ],
    techStack: [
      { label: "Windows", icon: Monitor },
      { label: "Excel", icon: FileSpreadsheet },
      { label: "Network", icon: Network },
      { label: "Database", icon: Database },
    ],
  },
  {
    id: "cgv",
    logo: "/logos/cgv-cinemas.svg",
    title: "IT Staff & Movie Engineer",
    company: "PT. Graha Layar Prima, Tbk (CGV Cinemas)",
    period: "2017",
    achievements: [
      "Maintained projection equipment and managed movie scheduling for optimal picture and sound quality",
      "Administered Cinema Management System (CMS), POS, and employee access management",
      "Managed content updates, movie scheduling, sales data, and product masters in CGV apps & POS",
      "Provided multi-tasking support as Manager on Duty (MOD) when required",
    ],
    techStack: [
      { label: "Projector", icon: Projector },
      { label: "DTS Audio", icon: Volume2 },
      { label: "Dolby", icon: Disc },
      { label: "Film", icon: Film },
    ],
  },
  {
    id: "travian",
    title: "E-commerce Specialist",
    company: "Travian Indonesia",
    period: "Aug 2010 – Dec 2013",
    achievements: [
      "Created and managed in-game currency and content for the Travian Browser Game, generating consistent monthly revenue of Rp4–12 million",
      "Built and maintained WordPress-based storefronts to market and sell in-game currency to domestic and international clients",
      "Handled end-to-end sales operations — from client acquisition to payment processing via internet banking — and set target values for currency exchange",
      "Gained early exposure to e-commerce operations, digital marketing, and online payment processing",
    ],
    techStack: [
      { label: "WordPress", icon: Globe },
      { label: "Internet Banking", icon: CreditCard },
      { label: "Game Economy", icon: Gamepad2 },
      { label: "Digital Sales", icon: ShoppingCart },
    ],
  },
  {
    id: "tifico",
    title: "IT Support Staff",
    company: "PT Tifico Fiber Indonesia, Tbk",
    period: "Oct 2009 – Dec 2009",
    achievements: [
      "Provided IT support services including PC/laptop installation, troubleshooting, and basic networking setup",
      "Configured basic mail server settings and maintained antivirus protection (Symantec) across workstations",
      "Performed data backup and restoration procedures to safeguard critical company data",
      "Applied foundational multimedia knowledge gained from computer and multimedia studies during internship",
    ],
    techStack: [
      { label: "Windows", icon: Monitor },
      { label: "Symantec Antivirus", icon: ShieldCheck },
      { label: "Mail Server", icon: Mail },
      { label: "Networking", icon: Network },
    ],
  },
];

function TechBadge({ item }: { item: TechItem }) {
  const Icon = item.icon;
  return (
    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
      <span className="p-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-500/20 shrink-0">
        <Icon size={12} />
      </span>
      {item.label}
    </div>
  );
}

export default function ExperienceTimeline() {
  return (
    <div className="flex flex-col gap-12">
      {/* Header */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Animated background orbs */}
        <motion.div
          className="absolute -top-10 left-[8%] w-56 h-56 rounded-full bg-emerald-400 blur-3xl opacity-10 pointer-events-none -z-10"
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-40px] right-[22%] w-64 h-64 rounded-full bg-amber-400 blur-3xl opacity-10 pointer-events-none -z-10"
          animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.14, 0.06] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 flex flex-col gap-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 tracking-wider uppercase font-outfit">
            Experience
            <span className="inline-flex items-center gap-1">
              <span className="h-px w-6 bg-emerald-400" />
              <span className="w-1 h-1 rounded-full bg-emerald-500" />
            </span>
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-outfit">
            Career <span className="text-emerald-600">Journey</span>
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
            9+ tahun membangun solusi teknologi, memimpin tim, dan mendorong transformasi digital di berbagai industri.
          </p>
          <span className="h-1 w-10 rounded-full bg-emerald-500 mt-1" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative h-40 md:h-52 rounded-2xl overflow-hidden bg-gradient-to-br from-[#022c1e] via-emerald-900 to-emerald-700 flex flex-col justify-between px-6 py-5">
            {/* Decorative arcs */}
            <svg className="absolute -right-10 -top-10 w-48 h-48 opacity-25" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#6ee7b7" strokeWidth="0.6" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="#6ee7b7" strokeWidth="0.5" opacity="0.6" />
            </svg>

            {/* City skyline silhouette */}
            <svg className="absolute right-0 bottom-0 h-full w-40 opacity-40" viewBox="0 0 160 160" preserveAspectRatio="xMaxYMax slice">
              {[
                { x: 92, w: 20, h: 90 },
                { x: 114, w: 16, h: 130 },
                { x: 132, w: 22, h: 70 },
                { x: 70, w: 18, h: 60 },
              ].map((b) => (
                <rect key={b.x} x={b.x} y={160 - b.h} width={b.w} height={b.h} fill="#34d399" opacity="0.5" />
              ))}
            </svg>

            {/* Star badge */}
            <div className="absolute top-4 right-4 w-8 h-8 rounded-lg border border-amber-400/40 bg-white/5 flex items-center justify-center z-10">
              <Star size={14} className="text-amber-400" />
            </div>

            <div className="relative z-10 flex items-center gap-4">
              <div className="w-16 h-16 shrink-0 rounded-full border border-emerald-300/30 bg-white/5 flex items-center justify-center">
                <Briefcase size={26} className="text-emerald-200" />
              </div>
              <div className="flex flex-col">
                <span className="text-emerald-300 font-outfit font-extrabold text-4xl leading-none">9+</span>
                <span className="text-white font-outfit font-bold text-lg mt-1">Years of Impact</span>
              </div>
            </div>

            <div className="relative z-10 flex flex-col gap-2">
              <span className="h-px w-full bg-white/15" />
              <span className="text-emerald-200 text-4xs uppercase tracking-widest font-bold">
                Luxury Retail · Construction · F&B · Entertainment
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const style = statAccent[stat.accent];
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{
                y: -6,
                boxShadow: `0 20px 40px -12px rgba(${style.glow}, 0.35)`,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
              className="glass-card flex flex-col items-center gap-2 text-center !p-5"
            >
              <motion.div
                initial={{ scale: 0, rotate: -120 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.08 + 0.15, type: "spring", stiffness: 260, damping: 14 }}
                whileHover={{ scale: 1.15, rotate: 8, transition: { duration: 0.2 } }}
                className={`p-2.5 rounded-full border ${style.iconBg} ${style.icon} ${style.border}`}
              >
                <Icon size={18} />
              </motion.div>
              <span className={`h-0.5 w-5 rounded-full ${style.line}`} />
              <span className={`text-2xl font-extrabold font-outfit ${style.value}`}>
                <CountUp value={stat.value} />
              </span>
              <span className="text-4xs text-slate-500 font-bold uppercase tracking-wide leading-snug">
                {stat.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Timeline + Featured role cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Timeline rail */}
        <div className="lg:col-span-3 relative">
          <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-slate-200 no-print" />
          <div className="flex flex-col gap-8">
            {timeline.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="relative flex items-start gap-4">
                  <div
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      item.current ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    <Icon size={16} />
                  </div>
                  <div className="flex flex-col pt-1.5">
                    <span className="text-sm font-bold text-slate-900 leading-snug">{item.company}</span>
                    <span className="text-xs font-semibold text-slate-500">{item.role}</span>
                    <span
                      className={`text-4xs font-bold uppercase tracking-wide mt-1.5 px-2 py-0.5 rounded-full w-fit ${
                        item.current ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Featured role cards */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {/* Card 1 — IT Business Partner (current, highlighted) */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-36 shrink-0 bg-emerald-700 text-white flex md:flex-col items-center justify-center gap-2 p-6 text-center">
              <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                <Briefcase size={20} />
              </div>
              <span className="text-4xs font-bold uppercase tracking-wide">Current Role</span>
            </div>

            <div className="flex-1 p-6 flex flex-col gap-4 border-b md:border-b-0 md:border-r border-emerald-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-outfit uppercase tracking-tight">
                  IT Business Partner
                </h3>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mt-0.5">
                  PT Permata Landmarq Abadi — Holding MRA Group
                </p>
                <p className="text-4xs font-semibold text-slate-400 uppercase tracking-wide mt-0.5">
                  Luxury & Lifestyle Retail Group — Multi Brand & Multi Entity
                </p>
                <span className="inline-block mt-2 text-4xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  Aug 2025 – Present
                </span>
              </div>
              <ul className="flex flex-col gap-1.5">
                {itBusinessPartnerAchievements.map((a) => (
                  <li
                    key={a}
                    className="text-xs text-slate-600 relative pl-4 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[7px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-emerald-500"
                  >
                    {a}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-2 pt-3 border-t border-emerald-100/80">
                <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Brands</span>
                <div className="flex flex-wrap items-center gap-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/bulgari.svg" alt="Bvlgari" className="h-4 w-auto max-w-[110px] object-contain" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/omega.svg" alt="Omega" className="h-7 w-auto max-w-[70px] object-contain" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/wiggle-wiggle.png" alt="Wiggle Wiggle" className="h-7 w-auto max-w-[80px] object-contain" />
                </div>
              </div>
            </div>

            <div className="md:w-64 shrink-0 p-6 flex flex-col gap-3">
              <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Focus Areas</span>
              <ul className="flex flex-col gap-2">
                {focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    {area}
                  </li>
                ))}
              </ul>
              <span className="mt-2 text-4xs font-bold text-emerald-700 bg-white border border-emerald-200 px-2.5 py-1 rounded-full w-fit">
                Reporting to COO
              </span>
            </div>
          </div>

          {/* Card 2 — IT Manager */}
          <div className="glass-card !p-0 flex flex-col md:flex-row overflow-hidden">
            <div className="flex-1 p-6 flex flex-col gap-4 md:border-r border-slate-100">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-700 text-white shrink-0">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-outfit uppercase tracking-tight">
                    IT Manager
                  </h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mt-0.5">
                    PT Permata Landmarq Abadi — Holding MRA Group
                  </p>
                  <p className="text-4xs font-semibold text-slate-400 uppercase tracking-wide mt-0.5">
                    Luxury & Lifestyle Retail Group — Multi Brand & Multi Entity
                  </p>
                  <span className="inline-block mt-2 text-4xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Jan 2024 – Jul 2025
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Key Achievements</span>
                <ul className="flex flex-col gap-1.5">
                  {itManagerAchievements.map((a) => (
                    <li
                      key={a}
                      className="text-xs text-slate-600 relative pl-4 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[7px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-emerald-500"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:w-52 shrink-0 p-6 flex flex-col gap-3">
              <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Technologies</span>
              <div className="flex flex-col gap-2.5">
                {itManagerTech.map((t) => (
                  <TechBadge key={t.label} item={t} />
                ))}
              </div>
            </div>
          </div>

          {/* Card 3 — IT Assistant Manager */}
          <div className="glass-card !p-0 flex flex-col md:flex-row overflow-hidden">
            <div className="flex-1 p-6 flex flex-col gap-4 md:border-r border-slate-100">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-700 text-white shrink-0">
                  <User size={16} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-outfit uppercase tracking-tight">
                    IT Assistant Manager
                  </h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mt-0.5">
                    PT Permata Landmarq Abadi — Holding MRA Group
                  </p>
                  <p className="text-4xs font-semibold text-slate-400 uppercase tracking-wide mt-0.5">
                    Luxury & Lifestyle Retail Group — Multi Brand & Multi Entity
                  </p>
                  <span className="inline-block mt-2 text-4xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Feb 2023 – Dec 2023
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Key Achievements</span>
                <ul className="flex flex-col gap-1.5">
                  {itAssistantAchievements.map((a) => (
                    <li
                      key={a}
                      className="text-xs text-slate-600 relative pl-4 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[7px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-emerald-500"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:w-52 shrink-0 p-6 flex flex-col gap-3">
              <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Technologies</span>
              <div className="flex flex-col gap-2.5">
                {itAssistantTech.map((t) => (
                  <TechBadge key={t.label} item={t} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Earlier experience — condensed grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {earlierRoles.map((job) => (
          <div key={job.id} className="glass-card flex flex-col gap-4 !p-6">
            <div>
              {job.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={job.logo} alt={job.company} className="h-8 w-auto max-w-[110px] object-contain object-left mb-2" />
              )}
              <h3 className="text-sm font-bold text-slate-900 font-outfit uppercase tracking-tight">
                {job.title}
              </h3>
              <p className="text-4xs font-bold text-slate-500 uppercase tracking-wide mt-1">
                {job.company}
              </p>
              <span className="inline-block mt-2 text-4xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                {job.period}
              </span>
            </div>
            {job.description && (
              <p className="text-xs text-slate-600 leading-relaxed">{job.description}</p>
            )}
            <div className="flex flex-col gap-2">
              <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Key Achievements</span>
              <ul className="flex flex-col gap-1.5">
                {job.achievements.map((a, idx) => (
                  <li
                    key={idx}
                    className="text-4xs text-slate-600 relative pl-4 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[6px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-emerald-500"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
              <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Tech Stack</span>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {job.techStack.map((t) => (
                  <TechBadge key={t.label} item={t} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
