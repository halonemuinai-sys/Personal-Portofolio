"use client";

import type { PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Gem, Layers, Code2, Target, Building2 } from "lucide-react";
import CountUp from "@/components/CountUp";
import styles from "./experience-metrics.module.css";

const metrics = [
  { icon: Briefcase, value: "9+", label: "Years Experience" },
  { icon: Gem, value: "8", label: "Luxury Brands" },
  { icon: Layers, value: "3", label: "ERP Implementations" },
  { icon: Code2, value: "16+", label: "Internal Applications" },
  { icon: Target, value: "100%", label: "Project Delivery Track Record" },
  { icon: Building2, value: "Multi", label: "Company & Entity" },
];

function moveSpotlight(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
}

export default function ExperienceMetrics() {
  const reduceMotion = useReducedMotion();

  return (
    <dl className={styles.grid} aria-label="Career highlights">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;

        return (
          <motion.div
            key={metric.label}
            className={`${styles.card} ${index === 0 ? styles.featured : ""}`}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            onPointerMove={reduceMotion ? undefined : moveSpotlight}
          >
            <dt className={styles.label}>{metric.label}</dt>
            <dd className={styles.content}>
              <span className={styles.cardTop} aria-hidden="true">
                <span className={styles.icon}><Icon size={19} strokeWidth={1.5} /></span>
                <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
              </span>
              <span className={styles.value}>
                <span className="sr-only">{metric.value}</span>
                <span aria-hidden="true" className={styles.animatedValue}>
                  {reduceMotion ? metric.value : <CountUp value={metric.value} duration={1.4} />}
                </span>
                <span aria-hidden="true" className={styles.printValue}>{metric.value}</span>
              </span>
            </dd>
          </motion.div>
        );
      })}
    </dl>
  );
}
