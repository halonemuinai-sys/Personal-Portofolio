"use client";

import { ArrowRight, Compass, Network, Sliders, Briefcase, Bot, Shield } from "lucide-react";

const valueProps = [
  {
    title: "Technology-to-Business Alignment",
    desc: "Menyelaraskan investasi teknologi dengan strategi bisnis untuk efisiensi operasional dan mendukung pertumbuhan.",
    icon: Compass,
  },
  {
    title: "Digital Transformation & System Integration",
    desc: "Memimpin implementasi ERP, CRM, dan omnichannel di ritel multi-brand untuk integrasi sistem yang seamless dan berdampak.",
    icon: Network,
  },
  {
    title: "IT Budget & Cost Governance",
    desc: "Mengelola anggaran IT end-to-end mulai dari perencanaan, vendor management hingga optimasi biaya dan value.",
    icon: Sliders,
  },
  {
    title: "Executive & Stakeholder Partnership",
    desc: "Menjadi partner strategis bagi COO, brand principals, dan leader bisnis dalam mencapai tujuan bisnis dan mitigasi risiko.",
    icon: Briefcase,
  },
  {
    title: "AI & Automation Leadership",
    desc: "Mengeksplorasi dan mengidentifikasi use case AI untuk meningkatkan efisiensi operasional dan kualitas pengambilan keputusan.",
    icon: Bot,
  },
  {
    title: "Governance & Risk Management",
    desc: "Membangun governance IT, kepatuhan hukum, keamanan data, dan standar operasional untuk mendukung pertumbuhan berkelanjutan.",
    icon: Shield,
  },
];

export default function ValueProposition() {
  return (
    <section id="expertise" className="section-container border-t border-slate-200">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left intro details */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-emerald-700 font-outfit">
            Value Proposition
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            I partner with luxury retail organisations to align technology strategy with business objectives — driving operational efficiency, elevating customer experience, and enabling sustainable growth.
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 mt-2 no-print"
          >
            Selengkapnya Tentang Saya
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Right Value Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {valueProps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="glass-card flex flex-col gap-3 !p-5">
                <div className="p-2 w-fit rounded-lg bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                  <Icon size={16} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug">{item.title}</h3>
                  <p className="text-4xs text-slate-500 leading-relaxed mt-2">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
