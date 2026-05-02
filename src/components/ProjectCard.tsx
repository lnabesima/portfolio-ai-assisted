"use client";

import { Project } from "@/data/projects";
import Image from "next/image";

type ProjectCardProps = {
  project: Project;
  onClick: (project: Project) => void;
  index: number;
};

export default function ProjectCard({ project, onClick, index }: ProjectCardProps) {
  const isFeatured = project.featured;
  const isEven = index % 2 === 0;

  return (
    <div 
      className={`relative w-full group transition-all duration-300 ${
        isFeatured ? "pt-24 pb-32" : "pt-12 pb-24"
      }`}
    >
      {/* Structural Anchor Line (Top) */}
      <div className="absolute top-0 left-0 w-full h-[4px] bg-black z-20" />

      <div className={`relative z-10 flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} md:items-stretch gap-12 px-6 md:px-12`}>
        
        {/* Project Visual / Sandwich */}
        <div className="relative w-full max-w-xl aspect-video shrink-0 group/visual">
          {/* Blueprint Measurement Lines */}
          <div className="absolute -top-4 left-0 w-full flex items-center gap-2 pointer-events-none opacity-0 group-hover/visual:opacity-100 transition-opacity">
            <div className="h-[1px] grow bg-black/20" />
            <span className="font-mono text-[10px] text-black/40 whitespace-nowrap">[ width: 100%_viewport ]</span>
            <div className="h-[1px] grow bg-black/20" />
          </div>

          {isFeatured && (
            <>
              <div className="brutal-border absolute inset-0 -rotate-2 bg-accent-2 opacity-60 transition-transform group-hover/visual:-rotate-3" />
              <div className="brutal-border absolute inset-0 rotate-2 bg-primary transition-transform group-hover/visual:rotate-3" />
            </>
          )}

          {/* Main Card */}
          <button
            onClick={() => onClick(project)}
            className={`brutal-border brutal-shadow relative inset-0 w-full h-full bg-neutral-bg overflow-hidden cursor-pointer text-left
              group-hover:-translate-y-2 group-hover:shadow-brutal-lg transition-all duration-300 ease-expo-out z-10`}
          >
            <div className="relative w-full h-full bg-neutral-fg/5 flex items-center justify-center">
              <span className="font-mono text-[10px] uppercase opacity-30 tracking-[0.2em]">
                {project.id}_sys_dump.bin
              </span>
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-black/10" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-black/10" />
            </div>

            {(project.status === "WIP" || project.status === "IDEATION") && (
              <div className="absolute -right-16 top-6 rotate-[35deg] bg-accent-1 brutal-border px-16 py-1 z-30 pointer-events-none border-black">
                <span className="font-display text-[10px] font-black tracking-tight whitespace-nowrap">
                  {project.status === "IDEATION" ? "CONCEPT_ONLY" : "UNDER_CONSTRUCTION"}
                </span>
              </div>
            )}

            <div className="absolute bottom-4 left-4 opacity-0 group-hover/visual:opacity-100 transition-all translate-x-[-10px] group-hover/visual:translate-x-0">
               <div className="bg-black text-white px-2 py-1 font-mono text-[10px] font-bold flex items-center gap-2">
                 OPEN_LOG <span className="text-accent-2">→</span>
               </div>
            </div>
          </button>
        </div>

        {/* Project Info - Flexible column that matches image height */}
        <div className={`relative flex flex-col justify-between w-full max-w-2xl ${isEven ? "md:text-left" : "md:text-right md:items-end"} py-2`}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className={`flex items-center gap-2 ${isEven ? "" : "md:flex-row-reverse"}`}>
                <span className="font-mono text-[10px] font-bold text-primary opacity-60">REF_{index.toString().padStart(3, '0')}</span>
                <div className="h-[1px] w-8 bg-primary/20" />
              </div>
              <h3 className="text-4xl md:text-6xl font-black text-neutral-fg tracking-tighter uppercase leading-[0.8]">
                {project.title}
              </h3>
              <p className="font-heading text-xl md:text-2xl font-bold opacity-80 leading-tight text-black max-w-xl">
                {project.tagline}
              </p>
            </div>

            <div className={`flex flex-wrap gap-2 ${isEven ? "" : "md:justify-end"}`}>
              {project.tech.map((t) => (
                <span key={t} className="brutal-border bg-neutral-bg px-3 py-1 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0px_black]">
                  {t}
                </span>
              ))}
            </div>

            <p className="font-body text-lg opacity-80 line-clamp-4 text-black/70 italic border-l-2 border-black/10 pl-4">
              {project.description}
            </p>
          </div>

          {/* Action Buttons - Straddling the bottom line of the image */}
          <div className={`flex flex-wrap gap-4 md:translate-y-1/2 mt-8 md:mt-0 ${isEven ? "" : "md:flex-row-reverse md:justify-start"}`}>
            <a 
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className={`brutal-border px-8 h-12 flex items-center justify-center font-display text-xs font-black transition-all leading-none pt-1 z-30 ${
                project.status === "ACTIVE" 
                ? "bg-neutral-bg brutal-shadow hover:-translate-y-1 hover:shadow-brutal-lg active:translate-y-0 active:shadow-none" 
                : "bg-black/10 text-black/40 cursor-not-allowed border-black/20 shadow-none"
              }`}
              onClick={(e) => project.status !== "ACTIVE" && e.preventDefault()}
            >
              SOURCE_CODE
            </a>

            <a 
              href={project.deploy}
              target="_blank"
              rel="noreferrer"
              className={`brutal-border px-8 h-12 flex items-center justify-center font-display text-xs font-black transition-all leading-none pt-1 z-30 ${
                project.status === "ACTIVE" 
                ? "bg-neutral-bg brutal-shadow hover:-translate-y-1 hover:shadow-brutal-lg active:translate-y-0 active:shadow-none" 
                : "bg-black/10 text-black/40 cursor-not-allowed border-black/20 shadow-none"
              }`}
              onClick={(e) => project.status !== "ACTIVE" && e.preventDefault()}
            >
              LIVE_DEP
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
