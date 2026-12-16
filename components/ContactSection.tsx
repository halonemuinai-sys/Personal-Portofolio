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
  MessageCircle,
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
      <div className="flex flex-col gap-6 items-center text-center">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold text-slate-900 font-outfit">Let&apos;s Connect</h3>
          <p className="text-sm text-slate-500">Connect with me on professional platforms.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
          <a href="https://www.linkedin.com/in/aris-setiyono-68037016a/" target="_blank" rel="noopener noreferrer" data-umami-event="contact-linkedin" className="glass-card flex items-center gap-3 !p-4 no-print">
            <div className="w-9 h-9 shrink-0 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center font-bold text-xs">
              in
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800">LinkedIn</p>
              <p className="text-4xs text-slate-500">/in/aris-setiyono</p>
            </div>
          </a>

          <a href="#" data-umami-event="contact-github" className="glass-card flex items-center gap-3 !p-4 no-print">
            <div className="w-9 h-9 shrink-0 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-4xs">
              GH
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800">GitHub</p>
              <p className="text-4xs text-slate-500">/aris-setiyono</p>
            </div>
          </a>

          <a href="mailto:csv.ares@gmail.com" data-umami-event="contact-email" className="glass-card flex items-center gap-3 !p-4 no-print">
            <div className="w-9 h-9 shrink-0 rounded-lg bg-emerald-700 text-white flex items-center justify-center">
              <Mail size={16} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800">Email</p>
              <p className="text-4xs text-slate-500">csv.ares@gmail.com</p>
            </div>
          </a>

          <a href="https://wa.me/6285155140987" target="_blank" rel="noopener noreferrer" data-umami-event="contact-whatsapp" className="glass-card flex items-center gap-3 !p-4 no-print">
            <div className="w-9 h-9 shrink-0 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
              <MessageCircle size={16} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800">WhatsApp</p>
              <p className="text-4xs text-slate-500">0851 – 5514 – 0987</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
