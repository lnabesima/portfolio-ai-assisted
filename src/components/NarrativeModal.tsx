"use client";

import { Project } from "@/data/projects";
import { useEffect } from "react";

type NarrativeModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function NarrativeModal({ project, onClose }: NarrativeModalProps) {
  // Prevent scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-neutral-fg/40 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />

      {/* Modal Content - Brutalist Newspaper style */}
      <div className="brutal-border brutal-shadow-lg relative w-full max-w-5xl max-h-[90vh] bg-neutral-bg overflow-y-auto flex flex-col">
        
        {/* Header Strip */}
        <div className="brutal-border border-l-0 border-r-0 border-t-0 bg-primary px-6 py-4 flex items-center justify-between">
          <span className="font-mono text-sm font-black uppercase text-white tracking-widest">
            Project_Narrative_Log // {project.id}
          </span>
          <button 
            onClick={onClose}
            className="brutal-border bg-neutral-bg p-2 hover:bg-accent-1 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8 md:p-12 flex flex-col gap-12">
          {/* Headline Section */}
          <div className="flex flex-col gap-4">
            <h2 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter">
              {project.title}
            </h2>
            <div className="flex flex-wrap gap-4 items-center">
              <span className="brutal-border bg-accent-2 px-4 py-1 font-display text-sm font-black">
                {project.status}
              </span>
              <div className="h-[2px] grow bg-black/10" />
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="underline font-mono text-sm font-bold hover:text-primary">GITHUB</a>
              )}
              {project.deploy && (
                <a href={project.deploy} target="_blank" rel="noreferrer" className="underline font-mono text-sm font-bold hover:text-primary">LIVE_DEMO</a>
              )}
            </div>
          </div>

          {/* Grid Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            <div className="md:col-span-2 flex flex-col gap-8">
              <section className="flex flex-col gap-4">
                <h4 className="font-display text-2xl font-black bg-accent-1 w-fit px-4 py-1">THE RATIONALE</h4>
                <p className="font-body text-xl leading-relaxed">
                  {project.narrative.rationale}
                </p>
              </section>

              <section className="flex flex-col gap-4">
                <h4 className="font-display text-2xl font-black bg-accent-2 w-fit px-4 py-1">THE CHALLENGES</h4>
                <p className="font-body text-xl leading-relaxed">
                  {project.narrative.challenges}
                </p>
              </section>

              <section className="flex flex-col gap-4">
                <h4 className="font-display text-2xl font-black bg-primary text-white w-fit px-4 py-1">LESSONS LEARNED</h4>
                <p className="font-body text-xl leading-relaxed">
                  {project.narrative.lessons}
                </p>
              </section>
            </div>

            <aside className="flex flex-col gap-8">
              <div className="brutal-border p-6 bg-neutral-fg/5 flex flex-col gap-4">
                <h5 className="font-mono text-sm font-black uppercase">Stack_Configuration</h5>
                <ul className="flex flex-col gap-2">
                  {project.tech.map(t => (
                    <li key={t} className="font-mono text-lg font-bold border-b border-black/10 pb-1">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="brutal-border p-6 bg-accent-1/20 flex flex-col gap-4">
                <h5 className="font-mono text-sm font-black uppercase">Technical_Footprint</h5>
                <p className="font-body text-sm italic">
                  This narrative is part of an ongoing experimental documentation system for full-stack architecture.
                </p>
              </div>
            </aside>

          </div>
        </div>

        {/* Footer Strip */}
        <div className="brutal-border border-l-0 border-r-0 border-b-0 p-6 flex justify-end">
          <button 
            onClick={onClose}
            className="brutal-border brutal-shadow bg-neutral-bg px-12 py-4 font-display text-lg font-black hover:-translate-y-1 hover:shadow-brutal-lg active:translate-y-0 active:shadow-none transition-all"
          >
            CLOSE_LOG
          </button>
        </div>
      </div>
    </div>
  );
}
