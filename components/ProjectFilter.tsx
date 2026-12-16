"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
  Smartphone,
  Zap,
  Webhook,
  Share2,
  ArrowRightLeft,
  Wind,
  Sheet,
  BookOpen,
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
}

export default function ProjectFilter() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: "all", label: "Semua Proyek", icon: LayoutGrid },
    { id: "app", label: "App Development", icon: Code2 },
    { id: "retail", label: "Luxury Retail", icon: ShoppingBag },
    { id: "erp", label: "ERP Integration", icon: Database },
    { id: "analytics", label: "Analytics & BI", icon: BarChart3 },
    { id: "compliance", label: "Governance & Security", icon: ShieldAlert },
  ];

  const projects: Project[] = [
    {
      id: "bvlgari-clienteling",
      title: "Bvlgari Advisor Portal (Clienteling HUB)",
      brand: "Bvlgari · Holding MRA Group",
      type: "Web Dashboard + Mobile App · Sales, CRM & Footfall Integration",
      badge: "Luxury Retail",
      imgBadge: "Mobile & CRM",
      category: "retail",
      description: "Ekosistem Web Dashboard & Mobile Advisor yang mengintegrasikan Sales, CRM, dan Footfall butik Bvlgari dalam satu platform, menggantikan rekap manual di Excel.",
      longDescription: "Bvlgari Advisor Portal (Clienteling HUB) adalah ekosistem aplikasi digital terpadu — Web Dashboard untuk manajemen dan Mobile Application untuk Client Advisor (CA) — yang merampingkan operasional butik ritel mewah Bvlgari. Aplikasi ini menjembatani keterbatasan sistem POS tradisional dengan mengintegrasikan tiga pilar data utama (Sales, CRM, & Footfall) secara otomatis, lengkap dengan dasbor performa MTD (toggle Value/Volume), otomatisasi perhitungan MDR Fee, pintasan clienteling ke WhatsApp/Email, dan customer intelligence berbasis segmentasi RFM.",
      challenges: "Data penjualan, CRM, dan trafik pengunjung butik tersebar di sistem POS (Retailsoft) dan CRM (AppSheet) yang terpisah, sehingga manajemen dan Client Advisor harus melakukan rekap manual di Excel untuk melihat performa harian, termasuk perhitungan MDR Fee kartu kredit yang rawan human error.",
      solutions: "Membangun jembatan integrasi otomatis antara Retailsoft (POS) dan AppSheet (CRM) ke dalam satu dasbor Web & Mobile, dilengkapi toggle Value/Volume, kalkulator MDR Fee otomatis, pintasan kontak WhatsApp/Email untuk clienteling, serta mesin segmentasi pelanggan RFM dengan rekomendasi Top 5 Collections.",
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
      description: "Dashboard eksekutif untuk sales, customer, omnichannel & performance analytics secara real-time.",
      longDescription: "Mempelopori pengembangan platform visualisasi data BI kustom organisasi. Sistem ini mengumpulkan data harian dari berbagai basis data POS toko fisik, transaksi ERP, dan profil CRM pelanggan, lalu menyajikannya dalam grafik performa penjualan, loyalitas pelanggan, dan tingkat perputaran stok secara dinamis bagi dewan direksi.",
      challenges: "Mengharmonisasikan struktur data yang tidak seragam (disparate data sources) dari berbagai sistem POS dan online store agar dapat diagregasikan ke dalam satu dashboard BI yang akurat dan real-time.",
      solutions: "Membangun pipa data (ETL pipeline) terotomatisasi yang menyaring dan menyatukan data ke dalam database PostgreSQL terpusat secara berkala. Menggunakan visualisasi visual chart yang interaktif untuk akses cepat manajemen.",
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
      description: "Implementasi Retailsoft & NetSuite ERP untuk standarisasi proses bisnis dan integrasi multi-entity.",
      longDescription: "Mengelola seluruh tahapan implementasi ERP ritel skala besar dari awal hingga go-live. Proyek ini mencakup pengumpulan kebutuhan dari berbagai unit bisnis, pemetaan proses bisnis, migrasi data inventaris bernilai tinggi dari sistem lama (legacy), koordinasi dengan vendor ERP, pelatihan ratusan staf butik, serta optimalisasi pasca-peluncuran.",
      challenges: "Melakukan migrasi ratusan ribu SKU produk multi-brand yang memiliki atribut kompleks (ukuran, warna, nomor seri jam tangan mewah) tanpa menghentikan penjualan harian toko fisik.",
      solutions: "Menyusun skrip validasi data otomatis dan melakukan simulasi go-live (dry run) bertahap di luar jam operasional toko. Menerapkan modul otomasi pelaporan untuk memangkas waktu rekonsiliasi akhir bulan.",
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
  const renderProjectIllustration = (id: string) => {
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
            <text x="145" y="147" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#dc2626">▼ 81.4% vs bulan lalu</text>
            <rect x="145" y="152" width="112" height="3" rx="1.5" fill="#e2e8f0" />
            <rect x="145" y="152" width="25" height="3" rx="1.5" fill="#7c3aed" />
            <text x="257" y="151" fontFamily={fontFamily} fontSize="4.5" fontWeight="700" fill="#7c3aed" textAnchor="end">22.3%</text>

            {/* Stat chips */}
            {[
              { x: 139, value: "26", color: "#0f172a", label: "Transaksi" },
              { x: 181, value: "87", color: "#059669", label: "Prospek" },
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
            <text x="10" y="126" fontFamily={fontFamily} fontSize="5" fill="#64748b">Aset & Kendaraan</text>
            <text x="10" y="139" fontFamily={fontFamily} fontSize="5" fill="#64748b">Vendor & Dokumen</text>
            <text x="10" y="152" fontFamily={fontFamily} fontSize="5" fill="#64748b">Keuangan</text>

            <rect x="6" y="198" width="88" height="16" rx="5" fill="#f8fafc" />
            <circle cx="16" cy="206" r="6" fill="#2563eb" />
            <text x="16" y="208" fontFamily={fontFamily} fontSize="4" fontWeight="700" fill="#ffffff" textAnchor="middle">AG</text>
            <text x="27" y="204.5" fontFamily={fontFamily} fontSize="4.5" fontWeight="700" fill="#1e293b">Administrator GA</text>
            <text x="27" y="210" fontFamily={fontFamily} fontSize="3.6" fill="#94a3b8">ROLE: ADMIN</text>

            {/* Header */}
            <text x="114" y="21" fontFamily={fontFamily} fontSize="10" fontWeight="800" fill="#0f172a">Overview Dashboard</text>
            <rect x="246" y="12" width="44" height="13" rx="6.5" fill="#ede9fe" />
            <text x="268" y="21" fontFamily={fontFamily} fontSize="5" fontWeight="700" fill="#7c3aed" textAnchor="middle">GA Suite</text>
            <text x="114" y="31" fontFamily={fontFamily} fontSize="4.5" fill="#64748b">Ringkasan manajemen terpadu: Aset, Asuransi, Kendaraan, Vendor.</text>

            {/* Stat cards */}
            {[
              { x: 114, color: "#2563eb", label: "TOTAL ASET", value: "5.485", unit: "unit", badge: "Baik 5.368" },
              { x: 180, color: "#059669", label: "POLIS ASURANSI", value: "40", unit: "policies", badge: "Aktif 40" },
              { x: 246, color: "#d97706", label: "ARMADA", value: "14", unit: "kendaraan", badge: "Aktif 14" },
              { x: 312, color: "#7c3aed", label: "VENDOR", value: "123", unit: "mitra", badge: "Active 118" },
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
      default:
        return null;
    }
  };

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="flex flex-col gap-8">
      {/* Background Glow */}
      <div className="bg-glow-emerald -bottom-20 -right-40" />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 no-print">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = filter === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                isSelected
                  ? "bg-[#023c26] border-[#023c26] text-white shadow-md"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {Icon && <Icon size={14} />}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={proj.id}
              className="glass-card flex flex-col justify-between overflow-hidden !p-0"
            >
              {/* Card Header Illustration */}
              <div className="h-40 w-full border-b border-slate-100 overflow-hidden relative">
                {renderProjectIllustration(proj.id)}

                {/* Floating Category Badge (Bottom-Left) */}
                <span className="absolute bottom-3 left-3 text-4xs font-bold text-white bg-emerald-800/80 border border-emerald-700/20 px-2.5 py-1 rounded-full backdrop-blur-md">
                  {proj.imgBadge}
                </span>

                {/* Floating Circle Arrow Button (Top-Right) */}
                <button
                  onClick={() => setSelectedProject(proj)}
                  data-umami-event="project-view-detail"
                  data-umami-event-project={proj.title}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-slate-200 flex items-center justify-center text-slate-800 hover:text-amber-700 hover:scale-105 transition-all cursor-pointer shadow-sm no-print"
                >
                  <span className="text-sm font-bold">↗</span>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">
                    {proj.title}
                  </h3>
                  <p className="text-4xs text-slate-500 leading-relaxed mt-2">
                    {proj.description}
                  </p>
                </div>

                {/* Tech stack & detail footer */}
                <div className="flex flex-col gap-3 pt-3 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map(tag => {
                      const meta = techMeta[tag];
                      const Icon = meta?.icon;
                      return (
                        <span
                          key={tag}
                          className="flex items-center gap-1.5 text-5xs px-2 py-1 rounded bg-slate-100 border border-slate-200/60 text-slate-600 font-semibold"
                        >
                          {Icon && (
                            <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${meta.bg} ${meta.text}`}>
                              <Icon size={8} />
                            </span>
                          )}
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setSelectedProject(proj)}
                    data-umami-event="project-view-detail"
                    data-umami-event-project={proj.title}
                    className="inline-flex items-center gap-1 text-4xs font-semibold text-emerald-700 hover:text-emerald-900 transition-colors cursor-pointer w-fit no-print"
                  >
                    Lihat Detail
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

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
              <div className="h-56 w-full border-b border-slate-100 relative">
                {renderProjectIllustration(selectedProject.id)}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                  <div className="flex flex-col gap-1">
                    <span className="text-5xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <User size={12} /> Peran Saya
                    </span>
                    <span className="font-semibold text-slate-800 leading-snug">{selectedProject.role}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-5xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Tag size={12} /> Kategori
                    </span>
                    <span className="font-semibold text-slate-800 leading-snug uppercase tracking-wide">
                      {selectedProject.category}
                    </span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex flex-col gap-4 text-sm leading-relaxed">
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-slate-800 font-outfit">Deskripsi Proyek</h4>
                    <p className="text-slate-500">{selectedProject.longDescription}</p>
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-rose-800 font-outfit">Tantangan & Hambatan</h4>
                    <p className="text-slate-500">{selectedProject.challenges}</p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h4 className="font-bold text-emerald-800 font-outfit">Solusi & Hasil</h4>
                    <p className="text-slate-500">{selectedProject.solutions}</p>
                  </div>
                </div>

                {/* All Tech stack pills */}
                <div className="flex flex-col gap-2 pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Teknologi yang Digunakan</h4>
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

                {selectedProject.blogSlug && (
                  <Link
                    href={`/blog/${selectedProject.blogSlug}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#023c26] text-white hover:bg-emerald-950 transition-all w-fit no-print"
                  >
                    <BookOpen size={15} />
                    Baca Studi Kasus Lengkap
                    <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
