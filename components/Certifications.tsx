"use client";

import { motion } from "framer-motion";
import { Award, Calendar, MapPin, Heart, GraduationCap, type LucideIcon } from "lucide-react";

const profile: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Calendar, label: "Date of Birth", value: "20 October 1992" },
  { icon: MapPin, label: "Place of Birth", value: "Wonogiri, Central Java" },
  { icon: Heart, label: "Status", value: "Married" },
];

const education = [
  { degree: "S1 — Computer Science", school: "Universitas Budi Luhur Jakarta", year: "2016" },
  { degree: "SMK", school: "SMK YP Karya 1 Tangerang", year: "2011" },
];

const certifications = [
  { name: "ISO 45001:2018 Awareness & Interpretation", issuer: "ISO Audit Training" },
  { name: "Internal Audit ISO 45001:2018 (Non-IRCA)", issuer: "ISO Audit Training" },
  { name: "Ethical Hacking: Beginner to Advanced", issuer: "Security Training" },
  { name: "Kali Linux: Tutorial for Beginners", issuer: "Security Training" },
  { name: "Wireshark: Beginner to Advanced", issuer: "Network Analysis" },
  { name: "Network Hacking: Intermediate to Advanced", issuer: "Security Training" },
];

export default function Certifications() {
  return (
    <section id="about" className="section-container border-t border-slate-200 scroll-mt-24">
      <div className="flex flex-col gap-2">
        <h2 className="section-title font-outfit">Profile, Education & Certifications</h2>
        <p className="section-subtitle">Data pribadi, riwayat pendidikan, dan pelatihan resmi yang telah diselesaikan.</p>
      </div>

      {/* Profile */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {profile.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card flex gap-4 items-center !p-4"
            >
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 shrink-0">
                <Icon size={18} />
              </div>
              <div>
                <p className="text-5xs text-slate-500 font-semibold tracking-wider uppercase">{item.label}</p>
                <h4 className="text-xs font-bold text-slate-800 leading-snug mt-0.5">{item.value}</h4>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Education + Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <h3 className="text-2xs font-bold text-slate-400 uppercase tracking-widest">Education</h3>
          <div className="flex flex-col gap-3">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card flex gap-4 items-center !p-4"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-700 border border-blue-500/20 shrink-0">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-snug">{edu.degree}</h4>
                  <p className="text-5xs text-slate-500 font-semibold tracking-wider uppercase mt-1">
                    {edu.school} · {edu.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-2xs font-bold text-slate-400 uppercase tracking-widest">Certifications & Training</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="glass-card flex gap-4 items-center !p-4"
              >
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-700 border border-amber-500/20 shrink-0">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-snug">{cert.name}</h4>
                  <p className="text-5xs text-slate-500 font-semibold tracking-wider uppercase mt-1">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
