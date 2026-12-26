"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Users, Database, Layers, Network, CheckCircle2, Bot, ArrowRight, type LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/arc/animated-counter/animated-counter";
import { Drawer, DrawerContent, useDrawerItem } from "@/components/arc/drawer/drawer";
import { motionTokens } from "@/components/arc/lib/motion-tokens";
import styles from "./achievements.module.css";

type MetricTone = "emerald" | "sky" | "amber" | "teal" | "green" | "cyan";

interface Achievement {
  icon: LucideIcon;
  value: string;
  label: string;
  detail: string;
  tone: MetricTone;
  /** What the drawer list counts, such as "brands". Required when items are set. */
  noun?: string;
  items?: string[];
}

interface Brand {
  name: string;
  /** Logo in /public/logos. Brands without one show their name in text. */
  logo?: string;
  /** Rendered height in px. Wordmarks differ a lot in proportion, so each is tuned to look the same size. */
  height?: number;
  tagline: string;
  group: BrandGroupId;
}

type BrandGroupId = "mra" | "serial";

const brandGroups: {
  id: BrandGroupId;
  company: string;
  label: string;
  period: string;
  scope: string;
  current?: boolean;
  companyLogo?: string;
}[] = [
  {
    id: "mra",
    company: "Holding MRA Group",
    label: "Luxury retail portfolio",
    period: "2023 – 2026",
    scope: "ERP, Clienteling, POS & IT Business Partnership",
  },
  {
    id: "serial",
    company: "SERIAL",
    label: "Lifestyle retail portfolio",
    period: "2026 – Present",
    scope: "2026 Digital Transformation · ERP, E-commerce, Data/BI & IT Stewardship",
    current: true,
    companyLogo: "/logos/serial.svg",
  },
];

const brands: Brand[] = [
  { name: "Bvlgari", logo: "/logos/bulgari.svg", height: 15, tagline: "High Jewelry & Timepieces", group: "mra" },
  { name: "Omega", logo: "/logos/omega.svg", height: 32, tagline: "Swiss Watchmaking", group: "mra" },
  { name: "Wiggle Wiggle", logo: "/logos/wiggle-wiggle.png", height: 28, tagline: "Lifestyle Retail", group: "mra" },
  { name: "Kiehl's", logo: "/logos/kiehls.svg", height: 32, tagline: "Luxury Skincare", group: "mra" },
  { name: "Lancôme", logo: "/logos/lancome.svg", height: 24, tagline: "Luxury Beauty", group: "mra" },
  { name: "YSL", logo: "/logos/ysl.svg", height: 34, tagline: "Yves Saint Laurent Beauty", group: "mra" },
  { name: "Armani Beauty", logo: "/logos/giorgio-armani.svg", height: 14, tagline: "Giorgio Armani Beauty", group: "mra" },
  { name: "Chronologie", logo: "/logos/chronologie.webp", height: 22, tagline: "Curator of Timepieces", group: "mra" },
  { name: "Corkcicle", logo: "/logos/corkcicle.svg", height: 16, tagline: "corkcicle.id · Drinkware", group: "serial" },
  { name: "Owala", logo: "/logos/owala.svg", height: 22, tagline: "owalalife.id · Hydration", group: "serial" },
  { name: "BAGGU", logo: "/logos/baggu.svg", height: 18, tagline: "Lifestyle & Accessories", group: "serial" },
];

const brandByName = new Map(brands.map((brand) => [brand.name, brand]));

function BrandMark({ brand, scale = 1 }: { brand: Brand; scale?: number }) {
  if (!brand.logo) return <span className={styles.wordmark}>{brand.name}</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static logos; next/image adds nothing for SVG
    <img
      src={brand.logo}
      alt={brand.name}
      className={styles.logo}
      style={{ height: Math.round((brand.height ?? 24) * scale) }}
      loading="lazy"
      decoding="async"
    />
  );
}

const achievements: Achievement[] = [
  {
    icon: Users,
    value: String(brands.length),
    label: "Luxury and lifestyle brands managed",
    detail: "Bvlgari, Omega, Corkcicle, Owala and more",
    tone: "amber",
    noun: "brands",
    items: brands.map((brand) => brand.name),
  },
  {
    icon: Database,
    value: "3",
    label: "ERP implementations",
    detail: "Ginee, Retailsoft, Oracle NetSuite",
    tone: "sky",
    noun: "ERPs",
    items: [
      "Oracle NetSuite ERP — Multi-entity rollout & finance integration (MRA & SERIAL)",
      "Retailsoft ERP — End-to-end luxury retail POS, stock & data migration (MRA Group)",
      "Ginee ERP — Omnichannel marketplace synchronization & order automation",
    ],
  },
  {
    icon: Layers,
    value: "16+",
    label: "Internal apps built",
    detail: "Web and mobile applications in production",
    tone: "emerald",
    noun: "apps",
    items: [
      "Catalogo (Catalog Digital) Mobile Apps (iOS & Android)",
      "CRM Internal (App Sheet)",
      "Mobile Apps Customer Advisor",
      "Digital Registration Customer (Mobile Apps)",
      "Dashboard & System Monitoring Sales, Clienteling, Projection Sales",
      "MRA Ops Suites",
      "Stock Opname System & Barcode System",
      "Digitalization Manual Book Watches",
      "QR Modern System with Tracking",
      "Implementation ERP (Ginee, Retailsoft, NetSuite)",
      "Audit System Social Media",
      "Marketing Plan Apps",
      "Helpdesk Automation System with SLA & KPI",
      "System Inventory and Tracking Budgeting",
      "System Monitoring Renew Subscription and Licensing",
      "Bvlgari Service Center",
    ],
  },
  {
    icon: Network,
    value: "Multi",
    label: "Entities managed",
    detail: "Multi-company and multi-brand groups",
    tone: "teal",
  },
  {
    icon: CheckCircle2,
    value: "100%",
    label: "Project delivery track",
    detail: "On-time and on-budget enterprise rollouts",
    tone: "green",
  },
  {
    icon: Bot,
    value: "AI",
    label: "Driven initiatives",
    detail: "Agentic workflows & retail intelligence",
    tone: "cyan",
  },
];

/** "16+" becomes 16 with a "+" suffix; text values such as "Multi" stay as they are. */
function Value({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return <span className={styles.value}>{value}</span>;
  return (
    <span className={styles.value}>
      <AnimatedCounter value={Number(match[1])} suffix={match[2] || undefined} animateOnView />
    </span>
  );
}

export default function AchievementHighlights() {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<Achievement | null>(null);
  const shown = useDrawerItem(selected);

  return (
    <section id="achievements" aria-labelledby="achievements-title" className={`section-container ${styles.arc}`}>
      <div className={styles.showcasePanel}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <h2 id="achievements-title" className={styles.title}>
              Achievement <span className={styles.titleAccent}>Highlights.</span>
            </h2>
            <p className={styles.lede}>
              Measurable results from leading retail operations, ERP transformations, and internal digital platforms.
            </p>
          </div>
          <a href="#projects" className={`${styles.link} no-print`}>
            See projects
            <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" className={styles.arrow} />
          </a>
        </div>

        <ul className={styles.grid}>
          {achievements.map((item, index) => {
            const Icon = item.icon;
            const body = (
              <>
                <div className={styles.cardTop}>
                  <span className={styles.iconBadge} data-tone={item.tone}>
                    <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  {item.items ? (
                    <span className={`${styles.more} no-print`}>
                      <span className={styles.moreText}>View {item.items.length} {item.noun}</span>
                      <ArrowRight size={13} strokeWidth={1.9} aria-hidden="true" className={styles.arrow} />
                    </span>
                  ) : null}
                </div>
                <div className={styles.figure}>
                  <Value value={item.value} />
                  <span className={styles.accentRule} data-tone={item.tone} aria-hidden="true" />
                  <p className={styles.label}>{item.label}</p>
                  <p className={styles.detail}>{item.detail}</p>
                </div>
              </>
            );

            return (
              <motion.li
                key={item.label}
                className={styles.item}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={
                  reduced
                    ? { duration: motionTokens.duration.instant }
                    : {
                        duration: motionTokens.duration.considered,
                        ease: [...motionTokens.ease.enter],
                        delay: index * 0.05,
                      }
                }
              >
                {item.items ? (
                  <button type="button" className={styles.cell} onClick={() => setSelected(item)}>
                    {body}
                  </button>
                ) : (
                  <div className={styles.cell}>{body}</div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>

      <div className={styles.brands}>
        <div className={styles.brandsHeader}>
          <div>
            <h3 className={styles.brandsTitle}>Brands I have worked with</h3>
            <p className={styles.brandsSubtitle}>
              11 global luxury and lifestyle brands managed across two multi-brand retail groups.
            </p>
          </div>
          <span className={styles.brandsCount}>{brands.length} global brands</span>
        </div>

        <div className={styles.brandPanels}>
          {brandGroups.map((group) => {
            const groupBrands = brands.filter((brand) => brand.group === group.id);
            return (
              <div
                key={group.id}
                className={`${styles.brandPanel} ${group.current ? styles.brandPanelCurrent : styles.brandPanelMra}`}
              >
                <div className={styles.panelTop}>
                  <div className={styles.panelMeta}>
                    <div className={styles.panelTitleRow}>
                      {group.companyLogo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={group.companyLogo}
                          alt={group.company}
                          className={styles.panelCompanyLogo}
                        />
                      ) : (
                        <span id={`brands-${group.id}`} className={styles.panelCompany}>
                          {group.company}
                        </span>
                      )}
                      <span
                        className={`${styles.panelBadge} ${group.current ? styles.panelBadgeCurrent : ""}`}
                      >
                        {group.current && <span className={styles.liveDot} aria-hidden="true" />}
                        {group.period}
                      </span>
                    </div>
                    <p id={group.companyLogo ? `brands-${group.id}` : undefined} className={styles.panelScope}>
                      {group.scope}
                    </p>
                  </div>
                  <span className={styles.panelCount}>{groupBrands.length} brands</span>
                </div>

                <ul
                  className={group.id === "mra" ? styles.logosMra : styles.logosSerial}
                  aria-labelledby={`brands-${group.id}`}
                >
                  {groupBrands.map((brand, idx) => (
                    <motion.li
                      key={brand.name}
                      className={group.id === "mra" ? styles.brandTile : styles.brandTileRow}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: reduced ? 0 : motionTokens.duration.standard,
                        delay: reduced ? 0 : idx * 0.035,
                        ease: [...motionTokens.ease.enter],
                      }}
                    >
                      <div className={styles.brandMarkWrap}>
                        <BrandMark brand={brand} />
                      </div>
                      <span className={styles.brandTagline}>{brand.tagline}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <Drawer open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DrawerContent
          side="right"
          className={styles.arc}
          title={shown?.label ?? "Details"}
          description={shown?.items ? `${shown.items.length} ${shown.noun}` : undefined}
        >
          <ol className={styles.list}>
            {shown?.items?.map((entry, idx) => {
              const brand = brandByName.get(entry);
              return (
                <li key={entry} className={styles.row}>
                  <span className={styles.index}>{idx + 1}</span>
                  <span>{entry}</span>
                  {brand?.logo ? (
                    <span className={styles.rowLogo} aria-hidden="true">
                      <BrandMark brand={{ ...brand, name: "" }} scale={0.75} />
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </DrawerContent>
      </Drawer>
    </section>
  );
}
