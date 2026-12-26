"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2, Workflow, Users, User, Eye, EyeOff, Lock, X,
} from "lucide-react";
import CountUp from "@/components/CountUp";
import styles from "./org-chart.module.css";
import { organizations, type OrgId, type OrgPerson } from "./org-chart-data";

const REVEAL_PASSWORD = "124";

const orgTabs: OrgId[] = ["serial", "mra"];

const enter = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function OrgNode({ person, revealed, lead = false }: { person: OrgPerson; revealed: boolean; lead?: boolean }) {
  const Icon = person.icon;

  return (
    <motion.div variants={enter} className={styles.node + (lead ? " " + styles.leadNode : "")}>
      <span className={styles.personIcon} aria-hidden="true"><Icon size={18} strokeWidth={1.6} /></span>
      <div className={styles.personInfo}>
        <p className={styles.personName}>
          {revealed ? person.name : (
            <><span className={styles.maskedName} aria-hidden="true" /><span className="sr-only">Nama disembunyikan</span></>
          )}
        </p>
        <p className={styles.personRole}>{person.role}</p>
        {person.tags && (
          <ul className={styles.tags} aria-label="Lingkup peran">
            {person.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
      </div>
      {person.grade !== undefined && <span className={styles.grade}>Grade {person.grade}</span>}
    </motion.div>
  );
}

export default function OrgChart() {
  const reduceMotion = useReducedMotion();
  const [activeOrg, setActiveOrg] = useState<OrgId>("serial");
  const organization = organizations[activeOrg];
  const tabRefs = useRef<Partial<Record<OrgId, HTMLButtonElement | null>>>({});

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: OrgId) => {
    const index = orgTabs.indexOf(id);
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight": nextIndex = (index + 1) % orgTabs.length; break;
      case "ArrowLeft": nextIndex = (index + orgTabs.length - 1) % orgTabs.length; break;
      case "Home": nextIndex = 0; break;
      case "End": nextIndex = orgTabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    const nextOrg = orgTabs[nextIndex];
    setActiveOrg(nextOrg);
    tabRefs.current[nextOrg]?.focus();
  };
  const [revealed, setRevealed] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (showPrompt) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [showPrompt]);

  const closePrompt = () => {
    setShowPrompt(false);
    setPassword("");
    setError(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (password === REVEAL_PASSWORD) {
      setRevealed(true);
      closePrompt();
    } else setError(true);
  };

  return (
    <section className={styles.section} aria-labelledby="org-chart-title">
        <div className={styles.toolbar}>
          <span className={styles.eyebrow}><span aria-hidden="true" />Struktur Organisasi</span>
          <button
            type="button"
            onClick={() => revealed ? setRevealed(false) : setShowPrompt(true)}
            className={styles.revealButton + " no-print"}
            aria-pressed={revealed}
          >
            {revealed ? <Eye size={15} /> : <EyeOff size={15} />}
            {revealed ? "Sembunyikan Nama Tim" : "Tampilkan Nama Tim"}
          </button>
        </div>
      <div className={styles.tabs} role="tablist" aria-label="Pilih perusahaan">
        {orgTabs.map((id) => (
          <button
            key={id}
            ref={(element) => { tabRefs.current[id] = element; }}
            id={"org-tab-" + id}
            type="button"
            role="tab"
            aria-selected={activeOrg === id}
            aria-controls="org-chart-panel"
            tabIndex={activeOrg === id ? 0 : -1}
            onClick={() => setActiveOrg(id)}
            onKeyDown={(event) => handleTabKeyDown(event, id)}
            className={styles.tab}
          >
            {activeOrg === id && <motion.span className={styles.tabIndicator} layoutId="org-active-tab" transition={{ duration: reduceMotion ? 0 : 0.2 }} />}
            <span>{organizations[id].tab}</span>
            <span className={styles.tabPeriod}>{organizations[id].period}</span>
          </button>
        ))}
      </div>
      <div key={activeOrg} role="tabpanel" id="org-chart-panel" aria-labelledby={"org-tab-" + activeOrg} tabIndex={0} className={styles.tabPanel}>
      <header>
        <div className={styles.intro}>
          <div>
            <span className={styles.companyLabel}>{organization.label}</span>
            <h2 id="org-chart-title">{organization.company}</h2>
            <p className={styles.description}>{organization.description}</p>
          </div>
          <aside className={styles.scope} aria-label="Lingkup layanan">
            <Building2 size={20} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <span className={styles.scopeTitle}>{organization.scopeTitle}</span>
              <p>{organization.scopeDescription}</p>
              <span className={styles.brands}>{organization.brands}</span>
            </div>
          </aside>
        </div>
      </header>

      <motion.div
        className={styles.canvas}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
      >
        <div className={styles.canvasToolbar}>
          <span><Workflow size={15} aria-hidden="true" /> {organization.division} <span className={styles.toolbarDivider}>/</span> Reporting Structure</span>
          <span className={styles.teamCount}><Users size={14} aria-hidden="true" /> {organization.count}</span>
        </div>

        <div className={styles.tree}>
          <motion.div variants={enter} className={styles.root}>
            <span className={styles.rootIcon} aria-hidden="true"><User size={22} strokeWidth={1.5} /></span>
            <div>
              <span className={styles.rootEyebrow}>Leadership</span>
              <h3>Aris Setiyono</h3>
              <p>{organization.rootRole}</p>
            </div>
          </motion.div>

          <div className={styles.departments + (activeOrg === "serial" ? " " + styles.withPartner : "")}>
            {organization.departments.map((department) => {
              const Icon = department.icon;
              return (
                <section key={department.id} className={styles.department + (department.external ? " " + styles.externalDepartment : "")} aria-labelledby={"org-" + department.id}>
                  <motion.div variants={enter} className={styles.departmentHeader}>
                    <span className={styles.departmentIcon}><Icon size={17} aria-hidden="true" /></span>
                    <div>
                      <h4 id={"org-" + department.id}>{department.title}</h4>
                      <p>{department.subtitle}</p>
                    </div>
                    <span className={styles.departmentCount}>{department.headcount ?? department.team.length + 1}</span>
                  </motion.div>
                  <OrgNode person={department.lead} revealed={revealed} lead />
                  {department.team.length > 0 && <ul className={styles.reports} aria-label={"Tim di bawah " + department.lead.role}>
                    {department.team.map((person) => (
                      <li key={person.name}><OrgNode person={person} revealed={revealed} /></li>
                    ))}
                  </ul>}
                </section>
              );
            })}
          </div>
        </div>
        <div className={styles.canvasFooter}>
          <span><span className={styles.lineSample} aria-hidden="true" /> Garis pelaporan langsung</span>
          {activeOrg === "serial"
            ? <span><span className={styles.dashedSample} aria-hidden="true" /> Koordinasi vendor eksternal</span>
            : <span>Tag menunjukkan penempatan brand / unit</span>}
        </div>
      </motion.div>

      <div className={styles.serviceBar}>
        <div className={styles.serviceIntro}>
          <span className={styles.serviceIcon}><Workflow size={19} aria-hidden="true" /></span>
          <span className={styles.serviceEyebrow}>Operating Model</span>
          <h3>{organization.model}</h3>
          <p>{organization.modelDescription}</p>
        </div>
        <dl className={styles.serviceStats}>
          {organization.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <span className="sr-only">{stat.value}</span>
                <span className={styles.counter} aria-hidden="true">{reduceMotion ? stat.value : <CountUp value={stat.value} />}</span>
                <span className={styles.printValue} aria-hidden="true">{stat.value}</span>
              </dd>
              <dd className={styles.statDetail}>{stat.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <footer className={styles.footer}>
        <span><Building2 size={14} aria-hidden="true" /> {organization.division} · {organization.tab}</span>
        <span>{organization.footer}</span>
      </footer>
      </div>

      <dialog ref={dialogRef} className={styles.dialog + " no-print"} aria-labelledby="org-dialog-title" onCancel={closePrompt} onClose={closePrompt}>
        <div className={styles.dialogHeader}>
          <span className={styles.dialogIcon}><Lock size={20} aria-hidden="true" /></span>
          <button type="button" onClick={closePrompt} className={styles.closeButton} aria-label="Tutup"><X size={18} /></button>
        </div>
        <h3 id="org-dialog-title">Tampilkan nama tim</h3>
        <p>Masukkan password untuk melihat nama anggota tim IT.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="org-team-password">Password</label>
          <input
            id="org-team-password"
            type="password"
            value={password}
            onChange={(event) => { setPassword(event.target.value); setError(false); }}
            autoFocus
            autoComplete="off"
            aria-invalid={error}
            aria-describedby={error ? "org-password-error" : undefined}
          />
          {error && <p id="org-password-error" className={styles.error} role="alert">Password salah, coba lagi.</p>}
          <div className={styles.dialogActions}>
            <button type="button" onClick={closePrompt}>Batal</button>
            <button type="submit">Tampilkan Nama</button>
          </div>
        </form>
      </dialog>
    </section>
  );
}
