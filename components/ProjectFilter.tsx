"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import styles from "./project-filter.module.css";
import {
  LayoutGrid,
  Code2,
  ShoppingBag,
  BarChart3,
  Database,
  ShieldAlert,
  X,
  User,
  Tag,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Zap,
  Webhook,
  Share2,
  ArrowRightLeft,
  Wind,
  Sheet,
  BookOpen,
  Server,
  Layers,
  ShoppingCart,
  FileText,
  CreditCard,
  HardDrive,
  LineChart,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

const techMeta: Record<string, { icon: LucideIcon; text: string; bg: string }> = {
  "Flutter": { icon: Smartphone, text: "text-cyan-600", bg: "bg-cyan-50" },
  "Supabase": { icon: Zap, text: "text-emerald-600", bg: "bg-emerald-50" },
  "REST API": { icon: Webhook, text: "text-violet-600", bg: "bg-violet-50" },
  "Next.js": { icon: Code2, text: "text-slate-900", bg: "bg-slate-100" },
  "PostgreSQL": { icon: Database, text: "text-blue-600", bg: "bg-blue-50" },
  "Chart.js": { icon: BarChart3, text: "text-rose-500", bg: "bg-rose-50" },
  "Retailsoft": { icon: Share2, text: "text-amber-600", bg: "bg-amber-50" },
  "AppSheet": { icon: Sheet, text: "text-emerald-600", bg: "bg-emerald-50" },
  "NetSuite": { icon: Share2, text: "text-blue-700", bg: "bg-blue-50" },
  "Data Migration": { icon: ArrowRightLeft, text: "text-orange-500", bg: "bg-orange-50" },
  "Tailwind CSS": { icon: Wind, text: "text-sky-500", bg: "bg-sky-50" },
  "NestJS": { icon: Server, text: "text-rose-600", bg: "bg-rose-50" },
  "Express.js": { icon: Server, text: "text-slate-700", bg: "bg-slate-100" },
  "Prisma": { icon: Layers, text: "text-slate-700", bg: "bg-slate-100" },
  "Proxmox": { icon: HardDrive, text: "text-orange-600", bg: "bg-orange-50" },
  "Shopify": { icon: ShoppingCart, text: "text-emerald-600", bg: "bg-emerald-50" },
  "Sanity CMS": { icon: FileText, text: "text-rose-500", bg: "bg-rose-50" },
  "Midtrans": { icon: CreditCard, text: "text-blue-600", bg: "bg-blue-50" },
  "Recharts": { icon: LineChart, text: "text-sky-600", bg: "bg-sky-50" },
};

interface Project {
  id: string;
  title: string;
  brand: string;
  type: string;
  badge: string;
  imgBadge: string;
  category: "app" | "retail" | "erp" | "analytics" | "compliance";
  description: string;
  longDescription: string;
  challenges: string;
  solutions: string;
  tags: string[];
  role: string;
  timeline: string;
  blogSlug?: string;
  links?: { label: string; href: string }[];
}

export default function ProjectFilter() {
  const [filter, setFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: "all", label: "All Projects", icon: LayoutGrid },
    { id: "app", label: "App Development", icon: Code2 },
    { id: "retail", label: "Retail & E-commerce", icon: ShoppingBag },
    { id: "erp", label: "ERP Integration", icon: Database },
    { id: "analytics", label: "Analytics & BI", icon: BarChart3 },
    { id: "compliance", label: "Governance & Security", icon: ShieldAlert },
  ];

  const projects: Project[] = [
    {
      id: "bi-serial",
      title: "BI Serial: Commerce Intelligence Platform",
      brand: "Corkcicle · Owala · BAGGU · SERIAL",
      type: "Web Dashboard · Sales, Inventory & Cross-Sell Analytics",
      badge: "Analytics",
      imgBadge: "BI & Commerce",
      category: "analytics",
      description: "Business intelligence platform for SERIAL's brands that brings sales, inventory, and basket analytics into one dashboard.",
      longDescription: "BI Serial is the internal business intelligence platform for SERIAL's lifestyle brands. It consolidates sales and inventory data into executive dashboards, including a Basket Size & Cross-Sell Intelligence module that measures attach rate, multi-unit basket share, and average order value per brand and sales channel, with a merchandising playbook that turns the numbers into actions for the commercial team.",
      challenges: "Sales, stock, and order data sat across NetSuite, the order management system, and each brand's online store, so management could not see basket behaviour or cross-sell opportunities per brand and channel without building spreadsheets by hand.",
      solutions: "Built a NestJS API on PostgreSQL with a Next.js dashboard. The basket module compares multi-unit and single-unit orders, sizes the cross-sell opportunity per brand, and ranks top accessory pairings. Automated inventory synchronization across the three brands has been validated, and the NetSuite, Anchanto, and Cloudflare integration roadmap is in progress.",
      tags: ["Next.js", "NestJS", "PostgreSQL", "NetSuite"],
      role: "Digital Operations Lead / Product Owner",
      timeline: "Nov 2026 – Present",
    },
    {
      id: "brand-websites",
      title: "Brand Websites: Corkcicle.id & Owalalife.id",
      brand: "Corkcicle · Owala · SERIAL",
      type: "Headless E-commerce · Deployment & Launch Readiness",
      badge: "E-commerce",
      imgBadge: "E-commerce",
      category: "retail",
      description: "Deployment and operation of the Corkcicle.id and Owalalife.id storefronts, from repository handover to payments and launch readiness.",
      longDescription: "Corkcicle.id and Owalalife.id are the Indonesian direct-to-consumer storefronts for two of SERIAL's brands. They were built by agency partners as headless sites: Next.js on top of the Shopify Storefront API, with Sanity CMS for editorial content. On SERIAL's side I own their deployment and day-to-day operation, and coordinate releases and audits with the agencies.",
      challenges: "The storefronts were built and held by external agencies, so SERIAL had little visibility into the code, the hosting, or the steps needed to run promotions, payments, and content changes without waiting on the vendor.",
      solutions: "Set up SERIAL's own copies of the repositories on the company GitHub account, with the agency repository kept as upstream. Produced a technical audit of the Corkcicle storefront and an SOP for setting up discounts across Shopify Admin and Sanity. Coordinated the Corkcicle 2.0 launch, including Midtrans payment activation and a storefront audit, and completed the Owala CMS training with the agency.",
      tags: ["Next.js", "Shopify", "Sanity CMS", "Midtrans"],
      role: "Digital Operations Lead / Deployment Owner",
      timeline: "Nov 2026 – Present",
      links: [
        { label: "Visit corkcicle.id", href: "https://corkcicle.id/" },
        { label: "Visit owalalife.id", href: "https://owalalife.id/" },
      ],
    },
    {
      id: "bvlgari-analytics",
      title: "Bvlgari Analytics Platform",
      brand: "Bvlgari · Holding MRA Group",
      type: "BI Dashboard · POS, CRM, Footfall & Inventory",
      badge: "Analytics",
      imgBadge: "BI & Forecasting",
      category: "analytics",
      description: "One dashboard for Bvlgari's POS, CRM, footfall, and inventory data, with automated stock sync, year-on-year comparison, and a sales simulator.",
      longDescription: "Bvlgari Analytics Platform brings boutique transactions, visits, and inventory valuation into a single Supabase database. It covers monthly, quarterly, and annual sales against target, a daily sales report, crossing sales between boutiques, CRM profiling of VIP, new, and repeat clients, and sandboxes for simulating targets and comparing January to June performance from 2023 to 2026.",
      challenges: "POS, CRM, and footfall data lived in separate systems and were combined by hand in Excel. Stock was pushed manually through legacy Google Apps Script, and card commission figures pasted from Excel arrived with inconsistent number formats.",
      solutions: "Synced transactions, visits, and inventory valuation into Supabase, with stock refreshed automatically on the first of each month from the Inventory Valuation API. Added auto-correct for pasted commission figures, conversion rate from combined footfall and POS data, a Comparison Sandbox with Excel export, and a sales simulator based on footfall, conversion, and campaigns.",
      tags: ["Supabase", "Recharts", "REST API"],
      role: "IT Business Partner / Product Owner",
      timeline: "2026",
      blogSlug: "bvlgari-analytics-platform",
    },
    {
      id: "mra-opssuite",
      title: "MRA OpsSuite",
      brand: "Holding MRA Group",
      type: "Internal Web App · GA, Assets, Marketing Budget & Approvals",
      badge: "App Development",
      imgBadge: "Operations Suite",
      category: "app",
      description: "Operations platform for General Affairs, assets, insurance, vehicles, and marketing budgets, with PO-gated payments and auditable approval links.",
      longDescription: "MRA OpsSuite is the internal operations platform for the companies of Holding MRA Group. It brings General Affairs, assets, insurance policies, vehicles, vendors, and marketing budgets into one place, with role-based access for GA, Legal, Finance, and auditors.",
      challenges: "Asset handovers, insurance renewals, and marketing spend were tracked in spreadsheets and email. Approvals were hard to audit, and the company and location recorded for each asset were often out of date.",
      solutions: "Built a Next.js app with an Express and Prisma API on PostgreSQL, deployed on the company's Proxmox server. Asset handover documents (BAP and BAST) move each asset to its new company, location, and room on approval and print as signed PDFs. Marketing payments are gated by purchase orders with tiered approval limits, and approval links log every decision with email, IP, and browser, expire after three days, and can be resent.",
      tags: ["Next.js", "Express.js", "Prisma", "PostgreSQL"],
      role: "IT Business Partner / Lead Developer",
      timeline: "2025 – 2026",
    },
    {
      id: "helpdesk-sla",
      title: "Helpdesk Automation with SLA & KPI",
      brand: "Holding MRA Group",
      type: "IT Service Management · Ticketing, SLA & Asset Inventory",
      badge: "App Development",
      imgBadge: "Helpdesk & SLA",
      category: "app",
      description: "IT helpdesk for every company in the group, with P1 to P4 priorities, automatic SLA clocks, breach alerts, and monthly SLA reports.",
      longDescription: "The MRA IT Helpdesk handles incidents for all of the group's companies and stores. Each ticket carries a priority, impact, and urgency, the SLA clock starts on its own, and the dashboard shows SLA compliance, open P1 and P2 tickets, 30-day mean time to resolve, and ticket ageing, next to the IT asset inventory and technician dispatch.",
      challenges: "IT requests from many companies and stores arrived by chat and email, so response and resolution times could not be measured, vendor delays were mixed with team delays, and SLA performance could not be reported to management.",
      solutions: "Built a Next.js frontend and Express API on PostgreSQL, hosted on-premise on Proxmox with JWT authentication. Every ticket records response and resolution times, the SLA clock pauses while a vendor is working on it, alerts fire when less than 15 minutes of SLA time remain, and a monthly SLA report exports to Excel.",
      tags: ["Next.js", "Express.js", "PostgreSQL", "Proxmox"],
      role: "Project Owner & Lead Developer",
      timeline: "2025 – 2026",
    },
    {
      id: "bvlgari-clienteling",
      title: "Bvlgari Advisor Portal (Clienteling HUB)",
      brand: "Bvlgari · Holding MRA Group",
      type: "Web Dashboard + Mobile App · Sales, CRM & Footfall Integration",
      badge: "Luxury Retail",
      imgBadge: "Mobile & CRM",
      category: "retail",
      description: "Web dashboard and mobile app for Bvlgari Client Advisors that brings sales, CRM, and boutique footfall into one platform, replacing manual Excel recaps.",
      longDescription: "Bvlgari Advisor Portal (Clienteling HUB) is an integrated set of apps: a web dashboard for management and a mobile app for Client Advisors, built to streamline Bvlgari boutique operations. It works around the limits of a traditional POS by combining three data pillars (sales, CRM, and footfall) automatically, with MTD performance dashboards (value and volume toggle), automated MDR fee calculation, clienteling shortcuts to WhatsApp and email, and RFM-based customer segmentation.",
      challenges: "Sales, CRM, and boutique traffic data were spread across a separate POS (Retailsoft) and CRM (AppSheet), so management and Client Advisors recapped daily performance by hand in Excel, including credit card MDR fees that were prone to human error.",
      solutions: "Built an automated integration between Retailsoft (POS) and AppSheet (CRM) into one web and mobile dashboard, with a value and volume toggle, an automatic MDR fee calculator, WhatsApp and email shortcuts for clienteling, and an RFM segmentation engine that recommends the top 5 collections.",
      tags: ["Flutter", "Retailsoft", "AppSheet", "REST API"],
      role: "IT Manager / Project Owner",
      timeline: "Feb 2023 – Dec 2024",
      blogSlug: "bvlgari-advisor-portal",
    },
    {
      id: "data-analytics",
      title: "Retail Data Analytics Platform",
      brand: "Holding MRA Group",
      type: "Custom SaaS · Data Aggregation · Omnichannel Analytics",
      badge: "Analytics",
      imgBadge: "Data & Analytics",
      category: "analytics",
      description: "Executive dashboard for sales, customer, omnichannel, and performance analytics in real time.",
      longDescription: "Pioneered the organisation's custom BI visualisation platform. It collects daily data from the physical stores' POS databases, ERP transactions, and CRM customer profiles, and presents sales performance, customer loyalty, and stock turnover charts for the board of directors.",
      challenges: "Harmonising inconsistent data structures from several POS systems and online stores so they could be aggregated into one accurate, real-time BI dashboard.",
      solutions: "Built an automated ETL pipeline that filters and consolidates the data into a central PostgreSQL database on a schedule, with interactive charts for quick access by management.",
      tags: ["Next.js", "PostgreSQL", "Chart.js"],
      role: "Project Initiator & IT Architect",
      timeline: "Jun 2024 – Aug 2025"
    },
    {
      id: "retail-erp",
      title: "ERP Transformation",
      brand: "Multi-Brand · Holding MRA Group",
      type: "SaaS / ERP · End-to-End Rollout",
      badge: "ERP",
      imgBadge: "ERP",
      category: "erp",
      description: "Retailsoft and NetSuite ERP implementation to standardise business processes and integrate multiple entities.",
      longDescription: "Managed every stage of a large retail ERP implementation from kickoff to go-live: gathering requirements from business units, mapping business processes, migrating high-value inventory data from legacy systems, coordinating with the ERP vendor, training hundreds of boutique staff, and optimising after launch.",
      challenges: "Migrating hundreds of thousands of multi-brand SKUs with complex attributes (size, colour, luxury watch serial numbers) without stopping daily sales in the physical stores.",
      solutions: "Wrote automated data validation scripts and ran staged go-live dry runs outside store hours. Added reporting automation to shorten month-end reconciliation.",
      tags: ["Retailsoft", "NetSuite", "Data Migration"],
      role: "IT Project Lead / ERP Coordinator",
      timeline: "Jan 2024 – Jul 2025"
    },
    {
      id: "it-governance",
      title: "IT Governance, Legal & Compliance Framework",
      brand: "Holding MRA Group",
      type: "IT Policy · Compliance · Risk Management",
      badge: "Compliance",
      imgBadge: "Compliance",
      category: "compliance",
      description: "Established and enforced IT governance frameworks covering data privacy, vendor contracts, software licensing compliance, and IT risk management.",
      longDescription: "Established and enforced IT governance frameworks covering data privacy, vendor contracts, software licensing compliance, and IT risk management. Aligned IT policies with legal and regulatory requirements across multi-brand retail entities, ensuring audit-readiness and operational integrity.",
      challenges: "Harmonising IT policies and compliance standards across multiple brand entities with different vendor contracts, software licenses, and data handling practices, while keeping the framework practical enough not to slow down daily store and business operations.",
      solutions: "Documented standardised IT governance policies covering data privacy, vendor contracts, and software licensing, then rolled out regular internal audits and risk assessments across all entities to maintain continuous compliance and audit-readiness.",
      tags: ["IT Policy", "Data Privacy", "License Compliance", "Vendor Governance", "Risk Management", "Audit Readiness"],
      role: "IT Governance Lead",
      timeline: "2024 – Present"
    }
  ];

  // SVG Illustration Renderer designed to match the mockup visual screens exactly
  const renderProjectIllustration = (id: string, variant: "thumb" | "modal" = "thumb") => {
    const fontFamily = "Arial, Helvetica, sans-serif";
    switch (id) {
      case "bvlgari-clienteling":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#f3f0fb" />
            <circle cx="90" cy="180" r="90" fill="#7c3aed" opacity="0.06" />
            <circle cx="330" cy="40" r="70" fill="#7c3aed" opacity="0.06" />

            {/* Phone frame */}
            <rect x="125" y="8" width="150" height="204" rx="20" fill="#ffffff" stroke="#ddd6f3" strokeWidth="2" />
            <rect x="180" y="16" width="40" height="4" rx="2" fill="#e2e8f0" />

            {/* Header */}
            <rect x="139" y="26" width="18" height="18" rx="5" fill="#111827" />
            <text x="148" y="39" fontFamily={fontFamily} fontSize="9" fontWeight="800" fill="#d4af37" textAnchor="middle">B</text>
            <text x="163" y="35" fontFamily={fontFamily} fontSize="7" fontWeight="800" fill="#1e1b3a">MPI Advisor</text>
            <text x="163" y="43" fontFamily={fontFamily} fontSize="5" fill="#94a3b8">Jessica Hartanto</text>
            <circle cx="248" cy="34" r="6" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <circle cx="264" cy="34" r="6" fill="none" stroke="#94a3b8" strokeWidth="1" />

            {/* All Stores pill */}
            <rect x="139" y="54" width="128" height="15" rx="7.5" fill="#ede9fe" />
            <text x="147" y="64.5" fontFamily={fontFamily} fontSize="6" fontWeight="700" fill="#6d28d9">All Stores</text>
            <path d="M256 61 L259 64 L262 61" stroke="#6d28d9" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            {/* Month / Year row */}
            <rect x="139" y="73" width="60" height="14" rx="7" fill="#f1f5f9" />
            <text x="147" y="83" fontFamily={fontFamily} fontSize="6" fontWeight="700" fill="#0f172a">July</text>
            <rect x="203" y="73" width="64" height="14" rx="7" fill="#f1f5f9" />
            <text x="211" y="83" fontFamily={fontFamily} fontSize="6" fontWeight="700" fill="#0f172a">2026</text>

            {/* Value / Volume toggle */}
            <rect x="139" y="91" width="128" height="16" rx="8" fill="#f1f5f9" />
            <rect x="139" y="91" width="64" height="16" rx="8" fill="#161327" />
            <text x="171" y="102" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#ffffff" textAnchor="middle">VALUE (IDR)</text>
            <text x="235" y="102" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#94a3b8" textAnchor="middle">VOLUME (QTY)</text>

            {/* MTD performance card */}
            <rect x="139" y="111" width="128" height="49" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <text x="145" y="122" fontFamily={fontFamily} fontSize="4.3" fontWeight="700" letterSpacing="0.3" fill="#7c3aed">PERFORMANCE (MTD)</text>
            <text x="145" y="137" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#0f172a">IDR 4,46M</text>
            <text x="145" y="147" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#dc2626">▼ 81.4% vs last month</text>
            <rect x="145" y="152" width="112" height="3" rx="1.5" fill="#e2e8f0" />
            <rect x="145" y="152" width="25" height="3" rx="1.5" fill="#7c3aed" />
            <text x="257" y="151" fontFamily={fontFamily} fontSize="4.5" fontWeight="700" fill="#7c3aed" textAnchor="end">22.3%</text>

            {/* Stat chips */}
            {[
              { x: 139, value: "26", color: "#0f172a", label: "Transactions" },
              { x: 181, value: "87", color: "#059669", label: "Prospects" },
              { x: 223, value: "11", color: "#b45309", label: "Follow Up" },
            ].map((c) => (
              <g key={c.label}>
                <rect x={c.x} y="164" width="38" height="24" rx="5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
                <text x={c.x + 19} y="177" fontFamily={fontFamily} fontSize="8.5" fontWeight="800" fill={c.color} textAnchor="middle">{c.value}</text>
                <text x={c.x + 19} y="184" fontFamily={fontFamily} fontSize="3.8" fontWeight="700" fill="#94a3b8" textAnchor="middle">{c.label}</text>
              </g>
            ))}

            {/* Store ranking row */}
            <rect x="139" y="192" width="128" height="16" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <circle cx="146" cy="200" r="3.5" fill="#facc15" />
            <text x="153" y="202" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#1e1b3a">Plaza Indonesia</text>
            <text x="261" y="202" fontFamily={fontFamily} fontSize="4.5" fontWeight="700" fill="#dc2626" textAnchor="end">▼ 69%</text>
          </svg>
        );
      case "data-analytics":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#f8fafc" />

            {/* Sidebar */}
            <rect x="0" y="0" width="92" height="220" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="8" y="8" width="14" height="14" rx="4" fill="#4338ca" />
            <text x="26" y="16" fontFamily={fontFamily} fontSize="6" fontWeight="800" fill="#1e293b">MRA Retail</text>
            <text x="26" y="22" fontFamily={fontFamily} fontSize="3.2" fontWeight="700" letterSpacing="0.3" fill="#6366f1">BVLGARI INTELLIGENCE</text>
            <line x1="0" y1="30" x2="92" y2="30" stroke="#f1f5f9" strokeWidth="1" />

            <rect x="4" y="36" width="84" height="14" rx="4" fill="#eef2ff" />
            <rect x="8" y="39" width="8" height="8" rx="2" fill="#4338ca" />
            <text x="20" y="45.5" fontFamily={fontFamily} fontSize="4.6" fontWeight="700" fill="#4338ca">Monthly Overview</text>
            <text x="8" y="61" fontFamily={fontFamily} fontSize="4.4" fill="#64748b">Quarterly Standard</text>
            <text x="8" y="73" fontFamily={fontFamily} fontSize="4.4" fill="#64748b">Annual Net Sales</text>
            <text x="8" y="85" fontFamily={fontFamily} fontSize="4.4" fill="#64748b">Store Performance</text>
            <text x="8" y="97" fontFamily={fontFamily} fontSize="4.4" fill="#64748b">Forecasting</text>

            <rect x="8" y="200" width="76" height="12" rx="4" fill="#fef2f2" />
            <text x="46" y="208" fontFamily={fontFamily} fontSize="4" fontWeight="700" fill="#dc2626" textAnchor="middle">Super Admin</text>

            {/* Header */}
            <text x="102" y="19" fontFamily={fontFamily} fontSize="9" fontWeight="800" fill="#0f172a">Monthly Overview</text>
            <text x="102" y="28" fontFamily={fontFamily} fontSize="4.3" fill="#64748b">Key Performance Indicators & Store Breakdown</text>
            <rect x="340" y="9" width="52" height="13" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <text x="366" y="18" fontFamily={fontFamily} fontSize="4.3" fontWeight="700" fill="#334155" textAnchor="middle">Jul 2026</text>

            {/* Hero cards */}
            <rect x="102" y="36" width="146" height="62" rx="6" fill="#0f1631" />
            <circle cx="112" cy="45" r="5" fill="#312e81" />
            <text x="112" y="47" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#c7d2fe" textAnchor="middle">$</text>
            <text x="121" y="47" fontFamily={fontFamily} fontSize="3.6" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">ANNUAL SALES (YTD)</text>
            <rect x="220" y="41" width="24" height="8" rx="4" fill="#134e2f" />
            <text x="232" y="47" fontFamily={fontFamily} fontSize="3" fontWeight="700" fill="#4ade80" textAnchor="middle">LIVE</text>
            <text x="112" y="67" fontFamily={fontFamily} fontSize="11" fontWeight="800" fill="#ffffff">Rp158,7 M</text>
            <text x="112" y="80" fontFamily={fontFamily} fontSize="3.6" fontWeight="700" fill="#4ade80">117.1% of Target</text>
            <rect x="112" y="84" width="126" height="3" rx="1.5" fill="#1e2749" />
            <rect x="112" y="84" width="126" height="3" rx="1.5" fill="#22c55e" />

            <rect x="254" y="36" width="144" height="62" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <circle cx="264" cy="45" r="5" fill="#eef2ff" />
            <text x="273" y="47" fontFamily={fontFamily} fontSize="3.6" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">ANNUAL TARGET</text>
            <text x="264" y="67" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#0f172a">Rp135,5 M</text>
            <text x="264" y="80" fontFamily={fontFamily} fontSize="3.8" fill="#64748b">Jan – Dec 2026</text>

            {/* Stat chips */}
            {[
              { x: 102, label: "YTD ITEMS", value: "1.371", trend: "+16.6%", up: true },
              { x: 174, label: "YTD TRANS", value: "1.069", trend: "+13.8%", up: true },
              { x: 246, label: "ITEMS MTD", value: "45", trend: "-18.2%", up: false },
              { x: 318, label: "TRANS MTD", value: "26", trend: "-36.6%", up: false },
            ].map((c) => (
              <g key={c.label}>
                <rect x={c.x} y="104" width="68" height="36" rx="5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
                <text x={c.x + 6} y="114" fontFamily={fontFamily} fontSize="3.4" fontWeight="700" letterSpacing="0.2" fill="#94a3b8">{c.label}</text>
                <text x={c.x + 6} y="126" fontFamily={fontFamily} fontSize="8" fontWeight="800" fill="#0f172a">{c.value}</text>
                <text x={c.x + 6} y="135" fontFamily={fontFamily} fontSize="3.4" fontWeight="700" fill={c.up ? "#059669" : "#dc2626"}>{c.trend}</text>
              </g>
            ))}

            {/* Store performance table */}
            <rect x="102" y="146" width="290" height="64" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <text x="112" y="158" fontFamily={fontFamily} fontSize="4.6" fontWeight="700" fill="#334155">Store Performance</text>
            <text x="112" y="164.5" fontFamily={fontFamily} fontSize="3.4" fill="#94a3b8">JULY 2026</text>
            {[
              { y: 176, name: "Plaza Indonesia", sales: "3.520.879.279", pct: "32.0%" },
              { y: 190, name: "Bali", sales: "826.318.919", pct: "16.5%" },
              { y: 204, name: "Plaza Senayan", sales: "115.981.982", pct: "2.9%" },
            ].map((r) => (
              <g key={r.name}>
                <text x="112" y={r.y} fontFamily={fontFamily} fontSize="4.2" fontWeight="700" fill="#1e293b">{r.name}</text>
                <text x="220" y={r.y} fontFamily={fontFamily} fontSize="4.2" fontWeight="700" fill="#334155" textAnchor="end">{r.sales}</text>
                <text x="270" y={r.y} fontFamily={fontFamily} fontSize="4.2" fontWeight="800" fill="#dc2626" textAnchor="end">{r.pct}</text>
                <rect x="330" y={r.y - 6} width="52" height="9" rx="4" fill="#fef2f2" />
                <text x="356" y={r.y} fontFamily={fontFamily} fontSize="3.2" fontWeight="700" fill="#dc2626" textAnchor="middle">BELOW</text>
              </g>
            ))}
          </svg>
        );
      case "retail-erp":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#f1f5f9" />
            <rect x="20" y="16" width="360" height="188" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />

            {/* Top Navigation */}
            <rect x="20" y="16" width="360" height="30" fill="#f8fafc" />
            <line x1="20" y1="46" x2="380" y2="46" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="34" y="36" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#0f172a">NetSuite</text>
            <circle cx="348" cy="31" r="4" fill="#94a3b8" />
            <circle cx="362" cy="31" r="4" fill="#94a3b8" />

            {/* Sidebar */}
            <rect x="20" y="46" width="64" height="158" fill="#f8fafc" />
            <line x1="84" y1="46" x2="84" y2="204" stroke="#e2e8f0" strokeWidth="1.5" />
            <rect x="30" y="58" width="8" height="8" rx="2" fill="#0284c7" opacity="0.7" />
            <rect x="42" y="59" width="34" height="6" rx="2" fill="#334155" />
            <rect x="30" y="76" width="8" height="8" rx="2" fill="#cbd5e1" />
            <rect x="42" y="77" width="38" height="6" rx="2" fill="#cbd5e1" />
            <rect x="30" y="94" width="8" height="8" rx="2" fill="#cbd5e1" />
            <rect x="42" y="95" width="30" height="6" rx="2" fill="#cbd5e1" />

            {/* Table */}
            <text x="94" y="60" fontFamily={fontFamily} fontSize="7" fontWeight="700" fill="#64748b">SKU</text>
            <text x="150" y="60" fontFamily={fontFamily} fontSize="7" fontWeight="700" fill="#64748b">DESCRIPTION</text>
            <text x="248" y="60" fontFamily={fontFamily} fontSize="7" fontWeight="700" fill="#64748b">ENTITY</text>
            <text x="320" y="60" fontFamily={fontFamily} fontSize="7" fontWeight="700" fill="#64748b">STATUS</text>
            <line x1="94" y1="66" x2="366" y2="66" stroke="#e2e8f0" strokeWidth="1" />

            {[80, 104, 128, 152].map((y, i) => (
              <g key={y}>
                <rect x="94" y={y - 8} width="34" height="6" rx="1.5" fill="#cbd5e1" />
                <rect x="150" y={y - 8} width="70" height="6" rx="1.5" fill="#e2e8f0" />
                <rect x="248" y={y - 8} width="40" height="6" rx="1.5" fill="#e2e8f0" />
                <circle cx="326" cy={y - 5} r="3" fill={i === 2 ? "#b45309" : "#059669"} />
                <line x1="94" y1={y + 6} x2="366" y2={y + 6} stroke="#f1f5f9" strokeWidth="1" />
              </g>
            ))}

            {/* Progress donut */}
            <rect x="290" y="130" width="72" height="60" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <text x="300" y="144" fontFamily={fontFamily} fontSize="6" fontWeight="700" fill="#64748b">MIGRATED</text>
            <circle cx="326" cy="166" r="14" fill="none" stroke="#e2e8f0" strokeWidth="4" />
            <circle cx="326" cy="166" r="14" fill="none" stroke="#0284c7" strokeWidth="4" strokeDasharray="70 88" strokeLinecap="round" />
            <text x="326" y="170" fontFamily={fontFamily} fontSize="8" fontWeight="800" fill="#0284c7" textAnchor="middle">80%</text>
          </svg>
        );
      case "it-governance":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#f8fafc" />

            {/* Sidebar */}
            <rect x="0" y="0" width="100" height="220" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="10" y="10" width="14" height="14" rx="4" fill="#1e3a8a" />
            <text x="30" y="18" fontFamily={fontFamily} fontSize="6.5" fontWeight="800" fill="#1e293b">MRA OpsSuite</text>
            <text x="30" y="25" fontFamily={fontFamily} fontSize="4" fill="#94a3b8">GA Portal</text>
            <line x1="0" y1="34" x2="100" y2="34" stroke="#f1f5f9" strokeWidth="1" />

            <rect x="0" y="42" width="3" height="15" fill="#2563eb" />
            <rect x="8" y="43" width="12" height="12" rx="3" fill="#eff6ff" />
            <text x="26" y="51" fontFamily={fontFamily} fontSize="5.5" fontWeight="700" fill="#2563eb">Dashboard GA</text>
            <text x="26" y="68" fontFamily={fontFamily} fontSize="5.5" fill="#64748b">Dashboard Compliance</text>
            <text x="26" y="85" fontFamily={fontFamily} fontSize="5.5" fill="#64748b">Dashboard Legal</text>

            <text x="10" y="100" fontFamily={fontFamily} fontSize="4" fontWeight="700" letterSpacing="0.4" fill="#94a3b8">GENERAL AFFAIRS</text>
            <text x="10" y="113" fontFamily={fontFamily} fontSize="5" fill="#64748b">Performance</text>
            <text x="10" y="126" fontFamily={fontFamily} fontSize="5" fill="#64748b">Assets & Vehicles</text>
            <text x="10" y="139" fontFamily={fontFamily} fontSize="5" fill="#64748b">Vendors & Documents</text>
            <text x="10" y="152" fontFamily={fontFamily} fontSize="5" fill="#64748b">Finance</text>

            <rect x="6" y="198" width="88" height="16" rx="5" fill="#f8fafc" />
            <circle cx="16" cy="206" r="6" fill="#2563eb" />
            <text x="16" y="208" fontFamily={fontFamily} fontSize="4" fontWeight="700" fill="#ffffff" textAnchor="middle">AG</text>
            <text x="27" y="204.5" fontFamily={fontFamily} fontSize="4.5" fontWeight="700" fill="#1e293b">Administrator GA</text>
            <text x="27" y="210" fontFamily={fontFamily} fontSize="3.6" fill="#94a3b8">ROLE: ADMIN</text>

            {/* Header */}
            <text x="114" y="21" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#0f172a">Overview Dashboard</text>
            <rect x="246" y="12" width="44" height="13" rx="6.5" fill="#ede9fe" />
            <text x="268" y="21" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#7c3aed" textAnchor="middle">GA Suite</text>
            <text x="114" y="31" fontFamily={fontFamily} fontSize="4.5" fill="#64748b">Unified overview: assets, insurance, vehicles, vendors.</text>

            {/* Stat cards */}
            {[
              { x: 114, color: "#2563eb", label: "TOTAL ASSETS", value: "5,485", unit: "units", badge: "Good 5,368" },
              { x: 180, color: "#059669", label: "INSURANCE", value: "40", unit: "policies", badge: "Active 40" },
              { x: 246, color: "#d97706", label: "FLEET", value: "14", unit: "vehicles", badge: "Active 14" },
              { x: 312, color: "#7c3aed", label: "VENDOR", value: "123", unit: "partners", badge: "Active 118" },
            ].map((c) => (
              <g key={c.label}>
                <rect x={c.x} y="40" width="62" height="52" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
                <rect x={c.x} y="40" width="3" height="52" fill={c.color} />
                <text x={c.x + 9} y="51" fontFamily={fontFamily} fontSize="3.6" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">{c.label}</text>
                <text x={c.x + 9} y="64" fontFamily={fontFamily} fontSize="9" fontWeight="800" fill="#0f172a">{c.value}</text>
                <text x={c.x + 9} y="71" fontFamily={fontFamily} fontSize="3.8" fill="#94a3b8">{c.unit}</text>
                <rect x={c.x + 9} y="78" width="46" height="8" rx="4" fill="#ecfdf5" />
                <text x={c.x + 32} y="83.5" fontFamily={fontFamily} fontSize="3.2" fontWeight="700" fill="#059669" textAnchor="middle">{c.badge}</text>
              </g>
            ))}

            {/* Category breakdown */}
            <rect x="114" y="100" width="150" height="112" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <text x="124" y="113" fontFamily={fontFamily} fontSize="5" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">CATEGORY BREAKDOWN</text>
            {[
              { y: 126, label: "Furniture & Fixtures", pct: 62, color: "#2563eb" },
              { y: 148, label: "Office & IT Equip", pct: 25, color: "#059669" },
              { y: 170, label: "Vehicle", pct: 48, color: "#0ea5e9" },
              { y: 192, label: "Freezer", pct: 12, color: "#d97706" },
            ].map((r) => (
              <g key={r.label}>
                <text x="124" y={r.y} fontFamily={fontFamily} fontSize="4.3" fill="#334155">{r.label}</text>
                <rect x="124" y={r.y + 4} width="130" height="3" rx="1.5" fill="#e2e8f0" />
                <rect x="124" y={r.y + 4} width={130 * (r.pct / 100)} height="3" rx="1.5" fill={r.color} />
              </g>
            ))}

            {/* Donut chart */}
            <rect x="270" y="100" width="106" height="112" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <text x="280" y="113" fontFamily={fontFamily} fontSize="5" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">ASSET CONDITION</text>
            <circle cx="323" cy="152" r="26" fill="none" stroke="#e2e8f0" strokeWidth="9" />
            <circle cx="323" cy="152" r="26" fill="none" stroke="#3b5bdb" strokeWidth="9" strokeDasharray="158 163" strokeLinecap="round" />
            <text x="323" y="150" fontFamily={fontFamily} fontSize="8" fontWeight="800" fill="#0f172a" textAnchor="middle">5.485</text>
            <text x="323" y="157" fontFamily={fontFamily} fontSize="3.4" fontWeight="700" fill="#94a3b8" textAnchor="middle">ASSETS</text>
            <circle cx="284" cy="192" r="2.5" fill="#3b5bdb" />
            <text x="290" y="194" fontFamily={fontFamily} fontSize="4" fill="#334155">Good 97.9%</text>
            <circle cx="284" cy="202" r="2.5" fill="#10b981" />
            <text x="290" y="204" fontFamily={fontFamily} fontSize="4" fill="#334155">Damaged 2.1%</text>
          </svg>
        );
      case "bi-serial":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#f8fafc" />
            {/* Sidebar */}
            <rect x="0" y="0" width="92" height="220" fill="#0f172a" />
            <text x="12" y="22" fontFamily={fontFamily} fontSize="8" fontWeight="800" fill="#ffffff">BI Serial</text>
            <text x="12" y="31" fontFamily={fontFamily} fontSize="4.2" fill="#94a3b8">Commerce Intelligence</text>
            {["Overview", "Sales", "Inventory", "Basket & Cross-Sell", "Channels"].map((item, i) => (
              <g key={item}>
                {i === 3 && <rect x="6" y={44 + i * 16} width="80" height="13" rx="4" fill="#1e3a8a" />}
                <text x="12" y={53 + i * 16} fontFamily={fontFamily} fontSize="5" fontWeight={i === 3 ? 700 : 400} fill={i === 3 ? "#ffffff" : "#94a3b8"}>{item}</text>
              </g>
            ))}
            {/* Header */}
            <text x="106" y="22" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#0f172a">Basket & Cross-Sell</text>
            <text x="106" y="31" fontFamily={fontFamily} fontSize="4.5" fill="#64748b">Attach rate, basket share and AOV per brand and channel</text>
            {/* Metric cards */}
            {[
              { x: 106, label: "ATTACH RATE", value: "3.4%", color: "#2563eb" },
              { x: 178, label: "MULTI-UNIT SHARE", value: "21%", color: "#059669" },
              { x: 250, label: "AOV MULTI-UNIT", value: "2.1x", color: "#d97706" },
              { x: 322, label: "TOP PAIRINGS", value: "12", color: "#0f172a" },
            ].map((c) => (
              <g key={c.label}>
                <rect x={c.x} y="40" width="66" height="40" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
                <text x={c.x + 8} y="52" fontFamily={fontFamily} fontSize="3.8" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">{c.label}</text>
                <text x={c.x + 8} y="68" fontFamily={fontFamily} fontSize="11" fontWeight="800" fill={c.color}>{c.value}</text>
              </g>
            ))}
            {/* Bars per brand */}
            <rect x="106" y="88" width="168" height="124" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <text x="116" y="101" fontFamily={fontFamily} fontSize="5" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">ATTACH RATE BY BRAND</text>
            {[
              { y: 116, label: "Corkcicle", pct: 38, color: "#0d9488" },
              { y: 144, label: "Owala", pct: 72, color: "#2563eb" },
              { y: 172, label: "BAGGU", pct: 54, color: "#d97706" },
            ].map((r) => (
              <g key={r.label}>
                <text x="116" y={r.y} fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#334155">{r.label}</text>
                <rect x="116" y={r.y + 5} width="148" height="7" rx="3.5" fill="#f1f5f9" />
                <rect x="116" y={r.y + 5} width={148 * (r.pct / 100)} height="7" rx="3.5" fill={r.color} />
              </g>
            ))}
            {/* Channel matrix */}
            <rect x="282" y="88" width="106" height="124" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <text x="292" y="101" fontFamily={fontFamily} fontSize="5" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">CHANNEL MATRIX</text>
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2].map((col) => (
                <rect key={`${row}-${col}`} x={292 + col * 30} y={110 + row * 24} width="26" height="20" rx="3" fill="#2563eb" opacity={0.15 + ((row * 3 + col) % 5) * 0.17} />
              ))
            )}
          </svg>
        );
      case "brand-websites":
        if (variant === "modal") {
          return (
            <div className="w-full h-full bg-gradient-to-br from-slate-100 via-slate-50 to-emerald-50/40 p-4 sm:p-5 flex items-center justify-center gap-3 sm:gap-4 overflow-hidden">
              {/* Corkcicle.id Live Storefront Frame */}
              <a
                href="https://corkcicle.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-full bg-white rounded-xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col group hover:border-emerald-500/50 hover:shadow-lg transition-all"
              >
                <div className="h-6 px-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-rose-300" />
                  <span className="w-2 h-2 rounded-full bg-amber-300" />
                  <span className="w-2 h-2 rounded-full bg-emerald-300" />
                  <span className="ml-1.5 px-2 py-0.5 rounded bg-white border border-slate-200/70 text-[9px] font-medium text-slate-500 group-hover:text-emerald-700 truncate flex-1 text-center">
                    corkcicle.id
                  </span>
                </div>
                <div className="relative flex-1 overflow-hidden bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/corkcicle-id.png"
                    alt="Corkcicle.id storefront layout"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </a>

              {/* Owalalife.id Live Storefront Frame */}
              <a
                href="https://owalalife.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-full bg-white rounded-xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col group hover:border-emerald-500/50 hover:shadow-lg transition-all"
              >
                <div className="h-6 px-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center gap-1.5 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-rose-300" />
                  <span className="w-2 h-2 rounded-full bg-amber-300" />
                  <span className="w-2 h-2 rounded-full bg-emerald-300" />
                  <span className="ml-1.5 px-2 py-0.5 rounded bg-white border border-slate-200/70 text-[9px] font-medium text-slate-500 group-hover:text-emerald-700 truncate flex-1 text-center">
                    owalalife.id
                  </span>
                </div>
                <div className="relative flex-1 overflow-hidden bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/owalalife-id.png"
                    alt="Owalalife.id storefront layout"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </a>
            </div>
          );
        }

        return (
          <div className="w-full h-full relative bg-gradient-to-br from-slate-100 to-teal-50/50 overflow-hidden">
            {/* Corkcicle mini browser */}
            <div className="absolute top-1.5 left-1.5 w-[64%] h-[68%] bg-white rounded-[5px] border border-slate-200 shadow-xs overflow-hidden flex flex-col">
              <div className="h-2 px-1 bg-slate-100 border-b border-slate-200/80 flex items-center gap-0.5 shrink-0">
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="w-1 h-1 rounded-full bg-slate-300" />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/corkcicle-id.png"
                alt=""
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Owala mini browser overlapping bottom-right */}
            <div className="absolute bottom-1.5 right-1.5 w-[64%] h-[68%] bg-white rounded-[5px] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="h-2 px-1 bg-slate-100 border-b border-slate-200/80 flex items-center gap-0.5 shrink-0">
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="w-1 h-1 rounded-full bg-slate-300" />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/owalalife-id.png"
                alt=""
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        );
      case "bvlgari-analytics":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#faf8f3" />
            <text x="20" y="24" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#111827">Comparison Sandbox</text>
            <text x="20" y="33" fontFamily={fontFamily} fontSize="4.8" fill="#6b7280">January to June, 2023 to 2026 · Physical + Incoming − Outgoing</text>
            <rect x="300" y="14" width="80" height="14" rx="7" fill="#111827" />
            <text x="340" y="23" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#d4af37" textAnchor="middle">Export to Excel</text>
            {/* KPI chips */}
            {[
              { x: 20, label: "CONVERSION", value: "18.6%" },
              { x: 112, label: "FOOTFALL", value: "4,920" },
              { x: 204, label: "YOY GROWTH", value: "+12.4%" },
              { x: 296, label: "STOCK SYNC", value: "Auto" },
            ].map((c) => (
              <g key={c.label}>
                <rect x={c.x} y="42" width="84" height="32" rx="6" fill="#ffffff" stroke="#ece6d8" strokeWidth="1" />
                <text x={c.x + 8} y="53" fontFamily={fontFamily} fontSize="3.8" fontWeight="700" letterSpacing="0.3" fill="#9ca3af">{c.label}</text>
                <text x={c.x + 8} y="67" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#111827">{c.value}</text>
              </g>
            ))}
            {/* Line chart */}
            <rect x="20" y="82" width="360" height="128" rx="6" fill="#ffffff" stroke="#ece6d8" strokeWidth="1" />
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1="36" y1={104 + i * 24} x2="364" y2={104 + i * 24} stroke="#f3f0e8" strokeWidth="1" />
            ))}
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
              <text key={m} x={44 + i * 62} y="202" fontFamily={fontFamily} fontSize="4.5" fill="#9ca3af" textAnchor="middle">{m}</text>
            ))}
            {[
              { year: "2023", color: "#cbd5e1", pts: [170, 166, 160, 164, 158, 152] },
              { year: "2024", color: "#94a3b8", pts: [160, 154, 150, 146, 148, 140] },
              { year: "2025", color: "#d4af37", pts: [150, 140, 136, 130, 126, 122] },
              { year: "2026", color: "#111827", pts: [140, 128, 120, 112, 106, 98] },
            ].map((s, si) => (
              <g key={s.year}>
                <polyline points={s.pts.map((y, i) => `${44 + i * 62},${y}`).join(" ")} fill="none" stroke={s.color} strokeWidth={si === 3 ? 2 : 1.4} strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={44 + 5 * 62} cy={s.pts[5]} r="2.2" fill={s.color} />
                <rect x={300} y={90 + si * 9} width="6" height="3" rx="1.5" fill={s.color} />
                <text x={310} y={93 + si * 9} fontFamily={fontFamily} fontSize="4.5" fill="#4b5563">{s.year}</text>
              </g>
            ))}
          </svg>
        );
      case "mra-opssuite":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#f8fafc" />
            {/* Hero */}
            <rect x="14" y="12" width="372" height="40" rx="8" fill="#0f172a" />
            <text x="26" y="29" fontFamily={fontFamily} fontSize="9" fontWeight="800" fill="#ffffff">Asset Handover (BAST)</text>
            <text x="26" y="40" fontFamily={fontFamily} fontSize="4.8" fill="#94a3b8">Approved handovers move assets to the new company, location and room</text>
            <rect x="318" y="22" width="56" height="18" rx="5" fill="#ffffff" />
            <text x="346" y="33.5" fontFamily={fontFamily} fontSize="5.5" fontWeight="700" fill="#0f172a" textAnchor="middle">New BAST</text>
            {/* Table */}
            <rect x="14" y="60" width="236" height="150" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="14" y="60" width="236" height="16" rx="8" fill="#f1f5f9" />
            <rect x="14" y="68" width="236" height="8" fill="#f1f5f9" />
            {["DOCUMENT", "FROM → TO", "STATUS"].map((h, i) => (
              <text key={h} x={24 + i * 82} y="71" fontFamily={fontFamily} fontSize="4" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">{h}</text>
            ))}
            {[
              { doc: "BAST/0141", route: "Holding → Retail", status: "Approved", color: "#059669", bg: "#ecfdf5" },
              { doc: "BAST/0140", route: "HQ → Store 12", status: "Pending", color: "#b45309", bg: "#fffbeb" },
              { doc: "BAP/0087", route: "GA → Legal", status: "Approved", color: "#059669", bg: "#ecfdf5" },
              { doc: "BAST/0139", route: "Store 4 → HQ", status: "Rejected", color: "#be123c", bg: "#fff1f2" },
              { doc: "BAP/0086", route: "Retail → Media", status: "Approved", color: "#059669", bg: "#ecfdf5" },
            ].map((r, i) => (
              <g key={r.doc}>
                <line x1="14" y1={92 + i * 24} x2="250" y2={92 + i * 24} stroke="#f1f5f9" strokeWidth="1" />
                <text x="24" y={86 + i * 24} fontFamily={fontFamily} fontSize="5.2" fontWeight="700" fill="#0f172a">{r.doc}</text>
                <text x="106" y={86 + i * 24} fontFamily={fontFamily} fontSize="5" fill="#475569">{r.route}</text>
                <rect x="188" y={79 + i * 24} width="40" height="10" rx="5" fill={r.bg} />
                <text x="208" y={86 + i * 24} fontFamily={fontFamily} fontSize="4.4" fontWeight="700" fill={r.color} textAnchor="middle">{r.status}</text>
              </g>
            ))}
            {/* PDF preview */}
            <rect x="260" y="60" width="126" height="150" rx="8" fill="#e2e8f0" />
            <rect x="272" y="70" width="102" height="130" rx="3" fill="#ffffff" />
            <text x="323" y="84" fontFamily={fontFamily} fontSize="5.5" fontWeight="800" fill="#0f172a" textAnchor="middle">HANDOVER RECORD</text>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x="280" y={92 + i * 10} width={i % 2 ? 70 : 86} height="3" rx="1.5" fill="#e2e8f0" />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <line x1={280 + i * 18} y1="182" x2={292 + i * 18} y2="182" stroke="#94a3b8" strokeWidth="0.8" />
              </g>
            ))}
            <text x="323" y="192" fontFamily={fontFamily} fontSize="3.6" fill="#94a3b8" textAnchor="middle">5 signatories</text>
          </svg>
        );
      case "helpdesk-sla":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="220" fill="#f8fafc" />
            <text x="16" y="22" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#0f172a">SLA Performance</text>
            <text x="16" y="31" fontFamily={fontFamily} fontSize="4.8" fill="#64748b">IT Shared Service · all companies · this month</text>
            {/* KPI cards */}
            {[
              { x: 16, label: "SLA COMPLIANCE", value: "96.4%", note: "Target ≥ 90%", color: "#059669" },
              { x: 110, label: "ACTIVE P1 / P2", value: "0", note: "Target zero", color: "#0f172a" },
              { x: 204, label: "30-DAY MTTR", value: "1.8h", note: "Target < 4h", color: "#2563eb" },
              { x: 298, label: "OPEN TICKETS", value: "24", note: "5 awaiting vendor", color: "#b45309" },
            ].map((c) => (
              <g key={c.label}>
                <rect x={c.x} y="40" width="86" height="44" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
                <text x={c.x + 8} y="51" fontFamily={fontFamily} fontSize="3.8" fontWeight="700" letterSpacing="0.3" fill="#94a3b8">{c.label}</text>
                <text x={c.x + 8} y="66" fontFamily={fontFamily} fontSize="11" fontWeight="800" fill={c.color}>{c.value}</text>
                <text x={c.x + 8} y="77" fontFamily={fontFamily} fontSize="4" fill="#94a3b8">{c.note}</text>
              </g>
            ))}
            {/* Ticket list */}
            <rect x="16" y="92" width="368" height="118" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            {[
              { code: "TKT-0124", title: "POS offline at boutique", p: "P1", pc: "#be123c", pbg: "#fff1f2", sla: 0.35 },
              { code: "TKT-0123", title: "Email access for new staff", p: "P3", pc: "#2563eb", pbg: "#eff6ff", sla: 0.7 },
              { code: "TKT-0122", title: "Printer driver at HQ", p: "P4", pc: "#475569", pbg: "#f1f5f9", sla: 0.9 },
              { code: "TKT-0121", title: "ERP report timeout", p: "P2", pc: "#b45309", pbg: "#fffbeb", sla: 0.55 },
            ].map((t, i) => (
              <g key={t.code}>
                {i > 0 && <line x1="16" y1={92 + i * 29.5} x2="384" y2={92 + i * 29.5} stroke="#f1f5f9" strokeWidth="1" />}
                <rect x="26" y={101 + i * 29.5} width="16" height="10" rx="5" fill={t.pbg} />
                <text x="34" y={108 + i * 29.5} fontFamily={fontFamily} fontSize="4.8" fontWeight="800" fill={t.pc} textAnchor="middle">{t.p}</text>
                <text x="50" y={105 + i * 29.5} fontFamily={fontFamily} fontSize="5.2" fontWeight="700" fill="#0f172a">{t.title}</text>
                <text x="50" y={113 + i * 29.5} fontFamily={fontFamily} fontSize="4.2" fill="#94a3b8">{t.code}</text>
                <rect x="270" y={104 + i * 29.5} width="100" height="4" rx="2" fill="#f1f5f9" />
                <rect x="270" y={104 + i * 29.5} width={100 * t.sla} height="4" rx="2" fill={t.sla < 0.4 ? "#e11d48" : "#10b981"} />
              </g>
            ))}
          </svg>
        );
      default:
        return null;
    }
  };

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter((project) => project.category === filter);
  const visibleProjects = expanded ? filteredProjects : filteredProjects.slice(0, 4);

  return (
    <div ref={listRef} className={styles.container}>
      <div className={styles.filters + " no-print"} role="group" aria-label="Filter projects by category">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={filter === category.id}
              onClick={() => { setFilter(category.id); setExpanded(false); }}
              className={styles.filter}
            >
              <Icon size={13} aria-hidden="true" />
              {category.label}
            </button>
          );
        })}
      </div>

      <motion.div id="featured-project-list" layout={!reduceMotion} className={styles.grid}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project) => (
            <motion.article
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
              key={project.id}
              className={styles.card}
            >
              <div className={styles.thumbnail} aria-hidden="true">
                {renderProjectIllustration(project.id)}
              </div>
              <div className={styles.content}>
                <span className={styles.category}>{project.imgBadge}</span>
                <h3>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tags}>
                  {project.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
                  {project.tags.length > 2 && <span aria-label={(project.tags.length - 2) + " more technologies"}>+{project.tags.length - 2}</span>}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                data-umami-event="project-view-detail"
                data-umami-event-project={project.title}
                aria-label={"View details: " + project.title}
                className={styles.openButton + " no-print"}
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className={styles.listFooter}>
        <span role="status" aria-live="polite">
          Showing {visibleProjects.length} of {filteredProjects.length} projects
        </span>
        {filteredProjects.length > 4 && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="featured-project-list"
            className={styles.moreButton + " no-print"}
            onClick={() => {
              setExpanded(!expanded);
              if (expanded) listRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
            }}
          >
            {expanded ? "Show fewer" : "Show more (" + (filteredProjects.length - visibleProjects.length) + ")"}
            {expanded ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
          </button>
        )}
      </div>

      {/* DETAILED PROJECT MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-md">
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-100 relative flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100/80 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Modal Visual Header */}
              <div className="h-60 w-full border-b border-slate-100 relative shrink-0">
                {renderProjectIllustration(selectedProject.id, "modal")}
              </div>

              {/* Modal Content */}
              <div className="p-8 flex flex-col gap-6">
                <div>
                  <span className="text-4xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-500/10 uppercase tracking-widest">
                    {selectedProject.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 font-outfit mt-3 leading-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500 mt-1">
                    {selectedProject.brand} — <span className="text-slate-400 font-normal">{selectedProject.type}</span>
                  </p>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                  <div className="flex flex-col gap-1">
                    <span className="text-5xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <User size={12} /> My role
                    </span>
                    <span className="font-semibold text-slate-800 leading-snug">{selectedProject.role}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-5xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Tag size={12} /> Category
                    </span>
                    <span className="font-semibold text-slate-800 leading-snug">
                      {categories.find((cat) => cat.id === selectedProject.category)?.label ?? selectedProject.category}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-5xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <CalendarDays size={12} /> Timeline
                    </span>
                    <span className="font-semibold text-slate-800 leading-snug">{selectedProject.timeline}</span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex flex-col gap-4 text-sm leading-relaxed">
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-slate-800 font-outfit">Project overview</h4>
                    <p className="text-slate-500">{selectedProject.longDescription}</p>
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-rose-800 font-outfit">Challenges</h4>
                    <p className="text-slate-500">{selectedProject.challenges}</p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-emerald-800 font-outfit">Solution & results</h4>
                    <p className="text-slate-500">{selectedProject.solutions}</p>
                  </div>
                </div>

                {/* All Tech stack pills */}
                <div className="flex flex-col gap-2 pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Technologies used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => {
                      const meta = techMeta[tag];
                      const Icon = meta?.icon;
                      return (
                        <span
                          key={tag}
                          className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-slate-100 border border-slate-200/60 text-slate-600 font-medium"
                        >
                          {Icon && (
                            <span className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${meta.bg} ${meta.text}`}>
                              <Icon size={10} />
                            </span>
                          )}
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {(selectedProject.blogSlug || (selectedProject.links && selectedProject.links.length > 0)) && (
                  <div className="flex flex-wrap items-center gap-3 no-print">
                    {selectedProject.blogSlug && (
                      <Link
                        href={`/blog/${selectedProject.blogSlug}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#023c26] text-white hover:bg-emerald-950 transition-all w-fit"
                      >
                        <BookOpen size={15} />
                        Read the full case study
                        <ArrowRight size={14} />
                      </Link>
                    )}
                    {selectedProject.links?.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-emerald-900 transition-all"
                      >
                        {item.label}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
