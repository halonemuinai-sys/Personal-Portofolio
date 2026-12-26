import {
  Code2, Server, Headphones, Monitor, User, ShoppingBag, ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type OrgId = "serial" | "mra";

export interface OrgPerson {
  name: string;
  role: string;
  grade?: number;
  icon: LucideIcon;
  tags?: string[];
}

export interface OrgDepartment {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  external?: boolean;
  headcount?: number;
  lead: OrgPerson;
  team: OrgPerson[];
}

interface Organization {
  tab: string;
  period: string;
  label: string;
  company: string;
  description: string;
  scopeTitle: string;
  scopeDescription: string;
  brands: string;
  division: string;
  rootRole: string;
  count: string;
  model: string;
  modelDescription: string;
  footer: string;
  departments: OrgDepartment[];
  stats: { value: string; label: string; detail: string }[];
}

// SERIAL reporting lines and roles: snapshot of
// D:/Serial/1 on 1/analisa-1on1-web/data/content.json (updated 2026-12-11).
// Updated per Aris: Kelvin is Digital Operations Engineer, reporting directly to Aris.
// Only organization fields are carried over; private 1-on-1 notes are excluded.
export const organizations: Record<OrgId, Organization> = {
  serial: {
    tab: "SERIAL",
    period: "Saat ini",
    label: "SERIAL · Lifestyle Retail & Brand Distribution",
    company: "PT Serial Cipta Berdikari",
    description: "Struktur Digital Operations & Internal Systems: memimpin modernisasi sistem bisnis (ERP, WMS/OMS, POS, Shopify), data warehouse & BI analytics, otomasi lintas divisi, serta IT stewardship dan koordinasi mitra eksternal.",
    scopeTitle: "Digital transformation. Connected enterprise.",
    scopeDescription: "ERP, Omnichannel Commerce, Data/BI & IT Stewardship",
    brands: "NetSuite · WMS/OMS · Shopify · Snowflake · AWS",
    division: "Digital Operations & IT",
    rootRole: "Digital Operations Lead",
    count: "3 internal · 4 tim agency (S16)",
    model: "Internal & Agency Partner",
    modelDescription: "Tim internal mengelola sistem dan operasional bisnis, didukung agency eksternal (4 personil) untuk keamanan dan pengembangan.",
    footer: "Business systems. E-commerce. IT support.",
    departments: [
      {
        id: "business-systems",
        title: "Business Systems",
        subtitle: "Tim internal · E-commerce",
        icon: ShoppingBag,
        lead: { name: "Yankie", role: "Business Systems Support", icon: ShoppingBag, tags: ["Shopify", "E-commerce"] },
        team: [],
      },
      {
        id: "digital-operations",
        title: "Digital Operations",
        subtitle: "Tim internal · Systems & Operations",
        icon: Monitor,
        lead: { name: "Kelvin", role: "Digital Operations Engineer", icon: Monitor, tags: ["NetSuite", "Anchanto", "POS"] },
        team: [],
      },
      {
        id: "external-partner",
        title: "External Partner",
        subtitle: "Agency eksternal · 4 personil",
        icon: ShieldCheck,
        external: true,
        headcount: 4,
        lead: { name: "Agency S16", role: "Security & Development Agency (4 orang)", icon: ShieldCheck, tags: ["Agency eksternal", "4 personil"] },
        team: [],
      },
    ],
    stats: [
      { value: "3", label: "Personil Internal", detail: "Digital Operations & IT" },
      { value: "4", label: "Tim Agency (S16)", detail: "Security & Development" },
      { value: "7", label: "Total Personil", detail: "3 internal dan 4 tim agency S16" },
    ],
  },
  mra: {
    tab: "MRA Group",
    period: "Sebelumnya",
    label: "Holding MRA Group",
    company: "PT Mugi Rekso Abadi",
    description: "Pembagian fungsi dan tanggung jawab tim IT untuk mendukung multi-brand dan multi-business unit secara efektif, terstruktur, dan berkelanjutan.",
    scopeTitle: "One team. Shared expertise.",
    scopeDescription: "Retail, Importer & Head Office",
    brands: "Bvlgari · Omega · Wiggle Wiggle",
    division: "IT Division",
    rootRole: "Group IT Business Partner",
    count: "7 personil",
    model: "Shared Service",
    modelDescription: "Satu tim IT melayani seluruh unit bisnis untuk efisiensi dan konsistensi.",
    footer: "Multi-brand. Multi-business unit.",
    departments: [
      {
        id: "development",
        title: "Development",
        subtitle: "Programming & Development",
        icon: Code2,
        lead: { name: "Umar Khatab", role: "Chief Programmer", grade: 5, icon: Code2 },
        team: [{ name: "Kustia Herawan", role: "Sr. Programmer", grade: 4, icon: Code2, tags: ["MRA Digital"] }],
      },
      {
        id: "infrastructure",
        title: "Infrastructure",
        subtitle: "Operations, Asset & Helpdesk",
        icon: Server,
        lead: { name: "Irwan Yuniar", role: "IT Infrastructure", grade: 5, icon: Server },
        team: [
          { name: "Firmansyah", role: "IT Staff Support", grade: 2, icon: Headphones, tags: ["Omega", "Chronologie"] },
          { name: "Diki Permana", role: "IT Staff", grade: 3, icon: Monitor, tags: ["Jamba", "Häagen-Dazs"] },
          { name: "Dino Suryadi", role: "Sr. IT Staff", grade: 4, icon: User, tags: ["PMD", "BMD", "MRA"] },
        ],
      },
    ],
    stats: [
      { value: "7", label: "Personil IT", detail: "Tim inti IT Division" },
      { value: "19", label: "Perusahaan", detail: "Dalam naungan MRA Group" },
      { value: "692", label: "Karyawan", detail: "Lintas perusahaan & unit bisnis" },
    ],
  },
};
