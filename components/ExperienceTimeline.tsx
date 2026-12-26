"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import ExperienceMetrics from "@/components/ExperienceMetrics";
import {
  Briefcase,
  TrendingUp,
  User,
  Building2,
  UtensilsCrossed,
  Clapperboard,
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
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

interface TechItem {
  label: string;
  icon: LucideIcon;
}

const timeline: { id: string; company: string; role: string; period: string; icon: LucideIcon; current: boolean }[] = [
  { id: "serial", company: "PT Serial Cipta Berdikari (SERIAL)", role: "Digital Operations Lead", period: "Nov 2026 – Present", icon: ShoppingBag, current: true },
  { id: "biz-partner", company: "Holding MRA Group", role: "IT Business Partner", period: "Aug 2025 – Oct 2026", icon: Briefcase, current: false },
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

const serialFocusAreas = [
  "Strategic IT & 2026 Roadmap",
  "Enterprise Systems (ERP / OMS / POS)",
  "Data Warehouse & BI Analytics",
  "Process Automation & Integration",
  "Security, Identity & IT Stewardship",
  "Team, Vendor & Change Leadership",
];

const serialScopeDomains = [
  { label: "ERP & Retail Ops", stack: "NetSuite · WMS/OMS · POS" },
  { label: "Commerce & Web", stack: "Shopify · Midtrans · Cloudflare" },
  { label: "Data & BI", stack: "BI Serial · Snowflake · Airflow · Looker" },
  { label: "Cloud & Governance", stack: "AWS · Google Workspace · SSO/RBAC · Notion" },
];

const serialAchievements: { pillar: string; text: string }[] = [
  {
    pillar: "Strategic Roadmap & Digital Transformation",
    text: "Defining and executing SERIAL's 2026 digital operations roadmap — aligning system modernization, build-vs-buy decisions, and ROI-driven initiatives with multi-brand retail expansion.",
  },
  {
    pillar: "Enterprise Systems & Omnichannel Ownership",
    text: "Owning the end-to-end internal technology landscape — NetSuite ERP, WMS/OMS (Anchanto), POS, Shopify storefronts (Corkcicle 2.0 & Owala), CRM, Notion, AWS, and Google Workspace — including Midtrans payment activation and agency storefront audits.",
  },
  {
    pillar: "Process Automation & Cross-System Integration",
    text: "Streamlining data flows across Sales, Finance, and Supply Chain — driving automated multi-brand inventory synchronization, workflow automation, and NetSuite–Anchanto–Cloudflare integration to eliminate manual bottlenecks.",
  },
  {
    pillar: "Data Infrastructure & Commercial BI",
    text: "Turning operational data into actionable executive insights via BI Serial, Snowflake data warehousing, Airflow pipelines, and Looker/BI dashboards for real-time sales, inventory, and basket-size tracking.",
  },
  {
    pillar: "Digital Assets, Security & IT Stewardship",
    text: "Governing SERIAL's internal digital estate — enforcing SSO/2FA and least-privilege RBAC across platforms, endpoint/MDM hygiene, backup & incident continuity runbooks, lightweight ITIL service desk SLAs, and license/vendor spend consolidation.",
  },
  {
    pillar: "Cross-Functional Leadership & Change Enablement",
    text: "Serving as strategic liaison across Operations, Finance, Sales, and Warehouse via a centralized Priority Board — leading the Digital Operations team and external vendors, negotiating contracts, and driving SOP & tool adoption company-wide.",
  },
];

const itBusinessPartnerAchievements = [
  "Elevated from IT Manager to IT Business Partner, reporting to COO — shifting focus from operations to strategic technology advisory across Bvlgari, Omega (Watch), and Wiggle Wiggle",
  "Partnered directly with brand principals and senior management to align IT investments with brand identity, customer experience standards, and global luxury retail requirements",
  "Led the NetSuite ERP implementation — overseeing requirements, vendor coordination, and phased rollout across entities to modernise financial and operational processes",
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
  const reduceMotion = useReducedMotion();
  const journeyRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>("serial");
  const [pulseId, setPulseId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start 70%", "end 85%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids = timeline.map((t) => t.id);
    const elements = ids
      .map((id) => document.getElementById(`role-${id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace(/^role-/, "");
          setActiveId(id);
        }
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJumpToRole = (id: string) => {
    setActiveId(id);
    setPulseId(id);
    const el = document.getElementById(`role-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }
    window.setTimeout(() => {
      setPulseId((prev) => (prev === id ? null : prev));
    }, 1400);
  };

  const activeIndex = Math.max(0, timeline.findIndex((t) => t.id === activeId));

  return (
    <div ref={journeyRef} className="flex flex-col gap-12">
      {/* Career overview */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            <span aria-hidden="true" className="h-px w-8 bg-emerald-700" />
            Experience
          </span>
          <h2 className="font-outfit text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            Career Journey
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600">
            9+ tahun membangun solusi teknologi, memimpin tim, dan mendorong transformasi digital di berbagai industri.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5 lg:p-8">
          <div className="flex items-center gap-5">
            <span className="font-outfit text-5xl font-semibold leading-none tracking-tight text-slate-900">9+</span>
            <div className="border-l border-slate-300 pl-5">
              <h3 className="text-base font-semibold text-slate-800">Years of Impact</h3>
              <p className="mt-1 text-xs text-slate-500">Technology &amp; business operations</p>
            </div>
          </div>
          <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600">
            Luxury Retail &middot; Construction &middot; F&amp;B &middot; Entertainment
          </p>
        </div>
      </div>

      <ExperienceMetrics />

      {/* Timeline + Featured role cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Animated Career Journey Rail */}
        <div className="lg:col-span-3 lg:sticky lg:top-28">
          <div className="flex items-center justify-between mb-4 px-1 no-print">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              2009 → 2026 Path
            </span>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full tabular-nums">
              {timeline.length - activeIndex} / {timeline.length}
            </span>
          </div>

          <div className="relative">
            {/* Base vertical track */}
            <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-slate-200 rounded-full no-print" />

            {/* Scroll-linked animated emerald progress rail */}
            <motion.div
              aria-hidden="true"
              className="absolute left-5 top-5 bottom-5 w-0.5 origin-top rounded-full bg-gradient-to-b from-emerald-500 via-emerald-600 to-teal-700 no-print"
              style={{ scaleY: reduceMotion ? 1 : smoothProgress }}
            />

            {/* Subtle upward career energy pulse traveling 2009 -> Present */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                className="absolute left-[18px] w-1.5 h-8 rounded-full bg-gradient-to-t from-transparent via-emerald-400 to-emerald-600 blur-[0.5px] pointer-events-none no-print"
                initial={{ top: "92%", opacity: 0 }}
                animate={{ top: ["92%", "4%"], opacity: [0, 0.85, 0.85, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.4 }}
              />
            )}

            <div className="flex flex-col gap-5">
              {timeline.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                const isPassed = idx <= activeIndex;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => handleJumpToRole(item.id)}
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.35,
                      delay: reduceMotion ? 0 : idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={reduceMotion ? undefined : { x: 4 }}
                    className={`group relative flex items-start gap-3.5 text-left rounded-xl p-1.5 -ml-1.5 transition-colors cursor-pointer ${
                      isActive ? "bg-emerald-50/70" : "hover:bg-slate-50"
                    }`}
                  >
                    {/* Milestone Node */}
                    <div className="relative z-10 shrink-0 mt-0.5">
                      {item.current && !reduceMotion && (
                        <span
                          aria-hidden="true"
                          className="absolute -inset-1 rounded-full bg-emerald-400/35 animate-ping"
                        />
                      )}
                      <motion.div
                        animate={
                          reduceMotion
                            ? undefined
                            : { scale: isActive ? 1.08 : 1 }
                        }
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className={`relative w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                          item.current
                            ? "bg-emerald-600 text-white border-emerald-200 shadow-md shadow-emerald-600/25"
                            : isActive
                              ? "bg-emerald-700 text-white border-emerald-200 shadow-md shadow-emerald-700/20"
                              : isPassed
                                ? "bg-slate-900 text-emerald-300 border-emerald-500/40"
                                : "bg-slate-800 text-slate-300 border-white group-hover:bg-emerald-700 group-hover:text-white"
                        }`}
                      >
                        <Icon size={15} />
                      </motion.div>
                    </div>

                    {/* Milestone Labels */}
                    <div className="flex flex-col pt-0.5 min-w-0">
                      <span
                        className={`text-xs font-bold leading-snug transition-colors ${
                          isActive
                            ? "text-emerald-950"
                            : "text-slate-900 group-hover:text-emerald-800"
                        }`}
                      >
                        {item.company}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 leading-snug">
                        {item.role}
                      </span>
                      <span
                        className={`text-4xs font-bold uppercase tracking-wide mt-1 px-2 py-0.5 rounded-full w-fit transition-colors ${
                          item.current || isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-700"
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Featured role cards */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          {/* Card 0 — Digital Operations Lead at SERIAL (current, highlighted) */}
          <div
            id="role-serial"
            className={`scroll-mt-28 rounded-2xl border border-emerald-200 bg-emerald-50/40 overflow-hidden flex flex-col md:flex-row transition-shadow duration-500 ${
              pulseId === "serial" ? "ring-2 ring-emerald-500/50 shadow-lg" : ""
            }`}
          >
            <div className="md:w-36 shrink-0 bg-emerald-700 text-white flex md:flex-col items-center justify-center gap-2 p-6 text-center">
              <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                <ShoppingBag size={20} />
              </div>
              <span className="text-4xs font-bold uppercase tracking-wide">Current Role</span>
            </div>

            <div className="flex-1 p-6 flex flex-col gap-4 border-b md:border-b-0 md:border-r border-emerald-100">
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logos/serial.svg" alt="SERIAL" className="h-6 w-auto max-w-32.5 object-contain object-left mb-3" />
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 font-outfit uppercase tracking-tight">
                    Digital Operations Lead
                  </h3>
                  <span className="text-[10px] font-semibold text-emerald-800 bg-white border border-emerald-200 px-2 py-0.5 rounded-full">
                    Internal Systems Product Manager
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mt-0.5">
                  PT Serial Cipta Berdikari (SERIAL)
                </p>
                <p className="text-4xs font-semibold text-slate-400 uppercase tracking-wide mt-0.5">
                  Lifestyle Retail &amp; Exclusive Brand Distribution — Omnichannel Multi-Brand Operations
                </p>
                <span className="inline-block mt-2 text-4xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  Nov 2026 – Present
                </span>
              </div>

              {/* Executive Business-Scale Mandate */}
              <div className="rounded-xl bg-white/90 border border-emerald-200/70 border-l-4 border-l-emerald-600 px-4 py-3">
                <p className="text-xs text-slate-700 leading-relaxed">
                  Leading SERIAL&apos;s <strong className="text-slate-900">2026 Digital Transformation</strong> (Operations Technology Officer mandate) — modernizing and governing the company&apos;s entire internal technology ecosystem from ERP, OMS/WMS, POS, and e-commerce to data warehousing, BI analytics, security, and IT stewardship across Operations, Finance, Sales, and Warehouse.
                </p>
              </div>

              {/* Business Scope & Strategic Responsibilities */}
              <ul className="flex flex-col gap-2">
                {serialAchievements.map((item) => (
                  <li
                    key={item.pillar}
                    className="text-xs text-slate-600 relative pl-4 leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[7px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-emerald-500"
                  >
                    <strong className="text-slate-800">{item.pillar}:</strong> {item.text}
                  </li>
                ))}
              </ul>

              {/* Clear System & Business Scope Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {serialScopeDomains.map((domain) => (
                  <div
                    key={domain.label}
                    className="rounded-lg bg-white/85 border border-emerald-100 px-3 py-2 flex flex-col gap-0.5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      {domain.label}
                    </span>
                    <span className="text-[11px] font-medium text-slate-600">{domain.stack}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-emerald-100/80">
                <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Brands Managed</span>
                <div className="flex flex-wrap items-center gap-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/corkcicle.svg" alt="Corkcicle" className="h-3.5 w-auto max-w-27.5 object-contain" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/owala.svg" alt="Owala" className="h-5 w-auto max-w-22.5 object-contain" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logos/baggu.svg" alt="BAGGU" className="h-4 w-auto max-w-20 object-contain" />
                </div>
              </div>
            </div>

            <div className="md:w-64 shrink-0 p-6 flex flex-col gap-4 justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Core Scope</span>
                <ul className="flex flex-col gap-2">
                  {serialFocusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2 text-xs font-medium text-slate-700 leading-snug">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-emerald-100/80">
                <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Business Scale</span>
                <div className="flex flex-col gap-1.5 text-[11px] text-slate-600">
                  <span className="font-semibold text-slate-800">Multi-Brand Omnichannel Retail</span>
                  <span>Cross-Dept: Ops · Finance · Sales · Warehouse</span>
                  <span>Governance: ITIL Intake · RBAC · Vendor SLA</span>
                </div>
                <span className="mt-1 text-4xs font-bold text-emerald-700 bg-white border border-emerald-200 px-2.5 py-1 rounded-full w-fit">
                  Reporting to Director
                </span>
              </div>
            </div>
          </div>

          {/* Card 1 — IT Business Partner (previous role) */}
          <div
            id="role-biz-partner"
            className={`scroll-mt-28 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col md:flex-row transition-shadow duration-500 ${
              pulseId === "biz-partner" ? "ring-2 ring-emerald-500/50 shadow-lg" : ""
            }`}
          >
            <div className="md:w-36 shrink-0 bg-slate-800 text-white flex md:flex-col items-center justify-center gap-2 p-6 text-center">
              <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                <Briefcase size={20} />
              </div>
              <span className="text-4xs font-bold uppercase tracking-wide">Previous Role</span>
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
                  Aug 2025 – Oct 2026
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
          <div
            id="role-it-manager"
            className={`scroll-mt-28 glass-card !p-0 flex flex-col md:flex-row overflow-hidden transition-shadow duration-500 ${
              pulseId === "it-manager" ? "ring-2 ring-emerald-500/50 shadow-lg" : ""
            }`}
          >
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
          <div
            id="role-it-asst-mra"
            className={`scroll-mt-28 glass-card !p-0 flex flex-col md:flex-row overflow-hidden transition-shadow duration-500 ${
              pulseId === "it-asst-mra" ? "ring-2 ring-emerald-500/50 shadow-lg" : ""
            }`}
          >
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
          <div
            key={job.id}
            id={`role-${job.id}`}
            className={`scroll-mt-28 glass-card flex flex-col gap-4 !p-6 transition-shadow duration-500 ${
              pulseId === job.id ? "ring-2 ring-emerald-500/50 shadow-lg" : ""
            }`}
          >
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
