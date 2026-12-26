"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectFilter from "@/components/ProjectFilter";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section-container border-t border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-outfit">
            Featured <span className="text-emerald-700">Projects.</span>
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
            Strategic projects I&apos;ve led to drive digital transformation and business efficiency.
          </p>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-950 no-print shrink-0 sm:mt-2"
        >
          Read case studies
          <ArrowRight size={14} />
        </Link>
      </div>

      <ProjectFilter />
    </section>
  );
}
