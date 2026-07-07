"use client";

import {
  BrainCircuit,
  Wind,
  Webhook,
  Database,
  ArrowRightLeft,
  BarChart3,
  PieChart,
  Sheet,
  ShoppingBag,
  Box,
  Cloud,
  Terminal,
} from "lucide-react";

export default function TechStack() {
  return (
    <section className="section-container border-t border-slate-200">
      <div className="flex flex-col gap-2">
        <h2 className="section-title font-outfit">Tech Stack & Tools</h2>
        <p className="section-subtitle">Sistem, platform, dan bahasa pemrograman yang aktif saya gunakan dalam operasional IT dan pengembangan solusi.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">

        {/* Frontend */}
        <div className="glass-card flex flex-col gap-4 !p-5">
          <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Frontend</h4>
          <div className="flex flex-col gap-3 text-xs font-semibold text-slate-800">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-sky-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="2"/><path d="M12 2v20M2 12h20M19 19L5 5M19 5L5 19"/></svg>
              <span>React</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 14.5h-2v-4.5H8.5v-2H11v-3.5h2v3.5h2.5v2H13v4.5z"/></svg>
              <span>Next.js</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-cyan-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12l9-9 9 9-9 9-9-9z"/><path d="M12 3v18"/></svg>
              <span>Flutter</span>
            </div>
            <div className="flex items-center gap-2">
              <Wind size={20} className="text-sky-400" />
              <span>Tailwind CSS</span>
            </div>
          </div>
        </div>

        {/* Backend */}
        <div className="glass-card flex flex-col gap-4 !p-5">
          <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Backend</h4>
          <div className="flex flex-col gap-3 text-xs font-semibold text-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-red-500 text-white font-bold flex items-center justify-center text-4xs">L</div>
              <span>Laravel</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-blue-600 text-yellow-300 font-bold flex items-center justify-center text-4xs">Py</div>
              <span>Python</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-slate-900 text-white font-bold flex items-center justify-center text-5xs">Ex</div>
              <span>Express.js</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              <span>Supabase</span>
            </div>
            <div className="flex items-center gap-2">
              <Webhook size={18} className="text-violet-500" />
              <span>REST API</span>
            </div>
          </div>
        </div>

        {/* Database & Storage */}
        <div className="glass-card flex flex-col gap-4 !p-5">
          <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Database & Storage</h4>
          <div className="flex flex-col gap-3 text-xs font-semibold text-slate-800">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/><path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg>
              <span>PostgreSQL</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              <span>Supabase</span>
            </div>
            <div className="flex items-center gap-2">
              <Database size={18} className="text-indigo-500" />
              <span>Database Design</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowRightLeft size={18} className="text-orange-500" />
              <span>Data Migration</span>
            </div>
          </div>
        </div>

        {/* Analytics & BI */}
        <div className="glass-card flex flex-col gap-4 !p-5">
          <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Analytics & BI</h4>
          <div className="flex flex-col gap-3 text-xs font-semibold text-slate-800">
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-amber-500" />
              <span>Power BI</span>
            </div>
            <div className="flex items-center gap-2">
              <PieChart size={18} className="text-blue-500" />
              <span>Looker Studio</span>
            </div>
            <div className="flex items-center gap-2">
              <Sheet size={18} className="text-emerald-600" />
              <span>Google Sheets</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 size={18} className="text-rose-500" />
              <span>Chart.js</span>
            </div>
          </div>
        </div>

        {/* ERP & E-Commerce */}
        <div className="glass-card flex flex-col gap-4 !p-5">
          <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">ERP & E-Commerce</h4>
          <div className="flex flex-col gap-3 text-xs font-semibold text-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-blue-800 text-white font-bold flex items-center justify-center text-4xs">N</div>
              <span>NetSuite</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-slate-900 text-amber-500 font-bold flex items-center justify-center text-4xs">R</div>
              <span>Retailsoft</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-orange-500 text-white font-bold flex items-center justify-center text-4xs">G</div>
              <span>Ginee ERP</span>
            </div>
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-green-600" />
              <span>Shopify</span>
            </div>
          </div>
        </div>

        {/* Cloud & DevOps */}
        <div className="glass-card flex flex-col gap-4 !p-5">
          <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Cloud & DevOps</h4>
          <div className="flex flex-col gap-3 text-xs font-semibold text-slate-800">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22h20L12 2z"/></svg>
              <span>Vercel</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-slate-900 text-white font-bold flex items-center justify-center text-5xs">GH</div>
              <span>GitHub</span>
            </div>
            <div className="flex items-center gap-2">
              <Box size={18} className="text-blue-500" />
              <span>Docker</span>
            </div>
            <div className="flex items-center gap-2">
              <Cloud size={18} className="text-orange-500" />
              <span>AWS (Basic)</span>
            </div>
          </div>
        </div>

        {/* AI & Tools */}
        <div className="glass-card flex flex-col gap-4 !p-5">
          <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">AI & Tools</h4>
          <div className="flex flex-col gap-3 text-xs font-semibold text-slate-800">
            <div className="flex items-center gap-2">
              <BrainCircuit size={16} className="text-purple-500" />
              <span>ChatGPT</span>
            </div>
            <div className="flex items-center gap-2">
              <BrainCircuit size={16} className="text-orange-500" />
              <span>Claude</span>
            </div>
            <div className="flex items-center gap-2">
              <BrainCircuit size={16} className="text-sky-500" />
              <span>Gemini</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal size={16} className="text-indigo-500" />
              <span>Prompt Engineering</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
