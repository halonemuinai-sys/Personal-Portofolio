"use client";

import {
  Mail,
  Phone,
  MapPin,
  HeartHandshake,
  Lightbulb,
  TrendingUp,
  FileText,
  ExternalLink,
  Quote,
  Calendar,
  CheckCircle2,
  Video,
  Building2,
  Coffee,
  ArrowUpRight,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

const traits = [
  { icon: HeartHandshake, title: "Strategic Partner", desc: "Driving technology strategy aligned with business goals." },
  { icon: Lightbulb, title: "Problem Solver", desc: "Solving complex challenges with practical solutions." },
  { icon: TrendingUp, title: "Value Driven", desc: "Focused on measurable impact and business growth." },
];

export default function ContactSection() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="contact" className="section-container border-t border-slate-200 scroll-mt-24">

      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase font-outfit">Get in Touch</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-outfit leading-tight">
            Let&apos;s Build Something Impactful <span className="text-emerald-700">Together</span>
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
            Saya selalu terbuka untuk mendiskusikan peluang baru, kemitraan strategis, dan ide-ide inovatif di bidang teknologi dan bisnis.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-2">
            {traits.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col gap-2">
                  <div className="p-2.5 w-fit rounded-full bg-emerald-50 text-emerald-700 border border-emerald-500/20">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="text-4xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 md:w-72 md:h-72 flex items-center justify-center">
            <div className="absolute inset-2 rounded-full bg-emerald-500/10 border border-emerald-500/10 -z-10" />
            <div className="absolute inset-10 rounded-full bg-emerald-500/5 -z-10" />
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-emerald-500/10 shadow-lg relative bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/profile.jpg"
                alt="Aris Setiyono"
                className="w-full h-full object-cover object-top scale-105"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Form + Contact Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

        {/* Form */}
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        {/* Contact details */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="glass-card flex flex-col gap-5">
            <div>
              <h3 className="text-lg font-bold text-slate-800 font-outfit">Contact Information</h3>
              <p className="text-4xs text-slate-500 mt-1">Feel free to reach out through any of these channels.</p>
            </div>

            <div className="flex items-start gap-4 text-sm pt-4 border-t border-slate-100">
              <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-700 flex items-center justify-center text-white">
                <Mail size={16} />
              </div>
              <div>
                <p className="text-5xs font-bold text-slate-500 uppercase tracking-widest">Email</p>
                <a href="mailto:csv.ares@gmail.com" className="text-sm text-slate-800 hover:text-emerald-700 transition-colors font-semibold block">
                  csv.ares@gmail.com
                </a>
                <p className="text-4xs text-slate-400 mt-0.5">I usually respond within 24 hours</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-sm pt-4 border-t border-slate-100">
              <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-700 flex items-center justify-center text-white">
                <Phone size={16} />
              </div>
              <div>
                <p className="text-5xs font-bold text-slate-500 uppercase tracking-widest">Phone / WhatsApp</p>
                <span className="text-sm text-slate-800 font-semibold block">0851 – 5514 – 0987</span>
                <p className="text-4xs text-slate-400 mt-0.5">Mon – Fri, 09.00 – 18.00 WIB</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-sm pt-4 border-t border-slate-100">
              <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-700 flex items-center justify-center text-white">
                <MapPin size={16} />
              </div>
              <div>
                <p className="text-5xs font-bold text-slate-500 uppercase tracking-widest">Location</p>
                <span className="text-sm text-slate-800 font-semibold block leading-tight">
                  Tangerang & Bekasi, Indonesia
                </span>
                <p className="text-4xs text-slate-400 mt-0.5">Available for onsite & remote meeting</p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-sm pt-4 border-t border-slate-100">
              <div className="w-10 h-10 shrink-0 rounded-full bg-emerald-700 flex items-center justify-center text-white">
                <FileText size={16} />
              </div>
              <div>
                <p className="text-5xs font-bold text-slate-500 uppercase tracking-widest">Resume (PDF)</p>
                <button
                  onClick={handlePrint}
                  data-umami-event="download-cv-contact"
                  className="text-sm text-emerald-700 hover:text-emerald-900 transition-colors font-semibold inline-flex items-center gap-1 cursor-pointer no-print"
                >
                  Download My Resume
                  <ExternalLink size={12} />
                </button>
                <p className="text-4xs text-slate-400 mt-0.5">Get a detailed overview of my experience</p>
              </div>
            </div>
          </div>

          <div className="glass-card !bg-emerald-50/60 !border-emerald-500/20 flex flex-col gap-3">
            <Quote size={22} className="text-emerald-600" />
            <p className="text-sm text-slate-700 leading-relaxed italic">
              Technology is best when it brings people together to create meaningful impact.
            </p>
            <span className="text-xs font-bold text-slate-800">— Aris Setiyono, S.Kom</span>
          </div>
        </div>
      </div>

      {/* Availability */}
      <div className="glass-card flex flex-col md:flex-row gap-8 !p-8">
        <div className="md:w-64 shrink-0 flex flex-col gap-3">
          <div className="w-11 h-11 rounded-full bg-emerald-700 text-white flex items-center justify-center">
            <Calendar size={18} />
          </div>
          <h3 className="text-base font-bold text-slate-900 font-outfit">Availability</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            I&apos;m currently available for new projects and strategic opportunities.
          </p>
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Project Type</span>
            <ul className="flex flex-col gap-2">
              {["IT Strategy & Transformation", "Digital Transformation", "System Implementation", "Technology Advisory"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Engagement</span>
            <ul className="flex flex-col gap-2">
              {["Full-time", "Part-time / Fractional", "Project-based", "Consulting"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Preferred Meeting</span>
            <ul className="flex flex-col gap-2">
              <li className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Video size={14} className="text-emerald-600 shrink-0" />
                Online Meeting (Google Meet / Zoom)
              </li>
              <li className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Building2 size={14} className="text-emerald-600 shrink-0" />
                Onsite Meeting
              </li>
              <li className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Coffee size={14} className="text-emerald-600 shrink-0" />
                Coffee Chat
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Let's Connect */}
      <div className="flex flex-col gap-7 items-center text-center pt-2">
        <div className="flex flex-col gap-1.5 items-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold tracking-wide uppercase text-emerald-700">
            Quick Channels
          </span>
          <h3 className="text-2xl font-bold text-slate-900 font-outfit tracking-tight">Let&apos;s Connect</h3>
          <p className="text-sm text-slate-500">Connect with me directly on professional platforms.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/aris-setiyono-68037016a/"
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="contact-linkedin"
            className="group relative flex items-center gap-3.5 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-[0_2px_8px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0A66C2]/40 hover:shadow-[0_14px_28px_-14px_rgba(10,102,194,0.28)] no-print"
          >
            <div className="w-11 h-11 shrink-0 rounded-xl bg-[#0A66C2]/[0.09] border border-[#0A66C2]/20 text-[#0A66C2] flex items-center justify-center transition-all duration-200 group-hover:bg-[#0A66C2] group-hover:border-[#0A66C2] group-hover:text-white group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M4.98 3.5a2.12 2.12 0 1 1 0 4.24 2.12 2.12 0 0 1 0-4.24zM3.15 9.25h3.66V20.5H3.15V9.25zm6.03 0h3.51v1.54h.05c.49-.93 1.69-1.91 3.47-1.91 3.71 0 4.4 2.44 4.4 5.62V20.5h-3.66v-5.32c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V20.5H9.18V9.25z" />
              </svg>
            </div>
            <div className="text-left min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-900 group-hover:text-[#0A66C2] transition-colors">LinkedIn</p>
              <p className="text-xs text-slate-500 truncate">/in/aris-setiyono</p>
            </div>
            <span className="w-7 h-7 shrink-0 rounded-full bg-slate-50 border border-slate-200/80 text-slate-400 flex items-center justify-center transition-all duration-200 group-hover:bg-[#0A66C2]/10 group-hover:border-[#0A66C2]/30 group-hover:text-[#0A66C2]">
              <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* GitHub */}
          <a
            href="#"
            data-umami-event="contact-github"
            className="group relative flex items-center gap-3.5 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-[0_2px_8px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-slate-400 hover:shadow-[0_14px_28px_-14px_rgba(15,23,42,0.22)] no-print"
          >
            <div className="w-11 h-11 shrink-0 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center transition-all duration-200 group-hover:bg-slate-900 group-hover:border-slate-900 group-hover:text-white group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] fill-current" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </div>
            <div className="text-left min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-900 transition-colors">GitHub</p>
              <p className="text-xs text-slate-500 truncate">/aris-setiyono</p>
            </div>
            <span className="w-7 h-7 shrink-0 rounded-full bg-slate-50 border border-slate-200/80 text-slate-400 flex items-center justify-center transition-all duration-200 group-hover:bg-slate-900 group-hover:border-slate-900 group-hover:text-white">
              <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* Email (Gmail) */}
          <a
            href="mailto:csv.ares@gmail.com"
            data-umami-event="contact-email"
            className="group relative flex items-center gap-3.5 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-[0_2px_8px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-rose-300 hover:shadow-[0_14px_28px_-14px_rgba(234,67,53,0.25)] no-print"
          >
            <div className="w-11 h-11 shrink-0 rounded-xl bg-rose-50/70 border border-rose-200/70 flex items-center justify-center transition-all duration-200 group-hover:bg-white group-hover:border-rose-300 group-hover:shadow-sm group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" aria-hidden="true">
                <path fill="#4285F4" d="M2 18.25V7.5l4.5 3.375V19.75H3.5A1.5 1.5 0 0 1 2 18.25z" />
                <path fill="#34A853" d="M20.5 19.75h-3V10.875L22 7.5v10.75a1.5 1.5 0 0 1-1.5 1.5z" />
                <path fill="#EA4335" d="M6.5 10.875V5.725L12 9.85l5.5-4.125v5.15L12 15l-5.5-4.125z" />
                <path fill="#C5221F" d="M2 6.65a2.15 2.15 0 0 1 3.44-1.72L6.5 5.725v5.15L2 7.5v-.85z" />
                <path fill="#FBBC05" d="M22 6.65a2.15 2.15 0 0 0-3.44-1.72L17.5 5.725v5.15L22 7.5v-.85z" />
              </svg>
            </div>
            <div className="text-left min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors">Email</p>
              <p className="text-xs text-slate-500 truncate">csv.ares@gmail.com</p>
            </div>
            <span className="w-7 h-7 shrink-0 rounded-full bg-slate-50 border border-slate-200/80 text-slate-400 flex items-center justify-center transition-all duration-200 group-hover:bg-rose-50 group-hover:border-rose-200 group-hover:text-rose-600">
              <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/6285155140987"
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="contact-whatsapp"
            className="group relative flex items-center gap-3.5 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-[0_2px_8px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#25D366]/50 hover:shadow-[0_14px_28px_-14px_rgba(37,211,102,0.3)] no-print"
          >
            <div className="w-11 h-11 shrink-0 rounded-xl bg-[#25D366]/12 border border-[#25D366]/25 text-[#1DA851] flex items-center justify-center transition-all duration-200 group-hover:bg-[#25D366] group-hover:border-[#25D366] group-hover:text-white group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] fill-current" aria-hidden="true">
                <path d="M12.031 2C6.504 2 2.01 6.494 2.01 12.02c0 1.766.461 3.49 1.337 5.008L2 22l5.102-1.338a9.974 9.974 0 0 0 4.929 1.298h.004c5.526 0 10.02-4.494 10.02-10.02A9.953 9.953 0 0 0 19.12 4.93 9.954 9.954 0 0 0 12.031 2zm5.851 14.236c-.247.696-1.44 1.33-2.001 1.414-.51.077-1.174.11-1.894-.118-.437-.139-.997-.324-1.714-.634-3.016-1.302-4.985-4.34-5.136-4.54-.15-.202-1.226-1.63-1.226-3.11 0-1.48.774-2.208 1.049-2.509.274-.3.6-.376.8-.376.2 0 .4.002.574.011.184.009.431-.07.674.515.25.601.85 2.075.925 2.225.075.15.125.325.025.526-.1.2-.15.325-.3.501-.15.175-.315.391-.45.526-.15.15-.306.312-.131.613.175.3.778 1.284 1.67 2.08 1.148 1.024 2.116 1.341 2.416 1.491.3.15.475.125.65-.075.175-.2.75-.876.95-1.176.2-.3.4-.25.675-.15.275.1 1.75.825 2.05.975.3.15.5.225.575.35.075.126.075.726-.172 1.422z" />
              </svg>
            </div>
            <div className="text-left min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-900 group-hover:text-[#15803d] transition-colors">WhatsApp</p>
              <p className="text-xs text-slate-500 truncate">0851 – 5514 – 0987</p>
            </div>
            <span className="w-7 h-7 shrink-0 rounded-full bg-slate-50 border border-slate-200/80 text-slate-400 flex items-center justify-center transition-all duration-200 group-hover:bg-[#25D366]/15 group-hover:border-[#25D366]/35 group-hover:text-[#1DA851]">
              <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
