"use client";

import Image from "next/image";
import { useState } from "react";
import { projects, Project } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import NarrativeModal from "@/components/NarrativeModal";

function NabeshimaMon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 2048 1862"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <title>Nabeshima Gyōyō Crest</title>
      <path fillRule="evenodd" clipRule="evenodd" d="M0 2C0 3.999 0.666992 4 1024 4C2047.33 4 2048 3.999 2048 2C2048 0.00100005 2047.33 0 1024 0C0.666992 0 0 0.00100005 0 2ZM886 198.167C833.82 203.082 759.641 234.363 703.861 274.976C690.455 284.737 671.106 300.136 671.04 301.096C671.018 301.424 673.28 305.474 676.067 310.096C689.536 332.435 700.924 359.785 706.423 383C713.469 412.747 714.187 444.769 708.433 472.683C707.783 475.838 707.85 475.902 716.138 480.04C727.91 485.918 739.335 493.695 749.913 503.031L759 511.051V500.486C759 473.327 764.565 447.799 775.019 427C787.654 401.864 808.704 380.159 842.5 357.425C857.242 347.508 869.968 339.617 870.403 340.122C870.583 340.33 871.299 341.625 871.996 343C875.551 350.014 882.364 358.922 886.381 361.807C891.826 365.717 901.042 369.305 910.865 371.338C917.183 372.646 919.368 372.66 927.809 371.453C941.009 369.565 950.744 366.701 961.912 361.422C969.753 357.716 972.595 355.682 978.94 349.237C995.783 332.127 1005.14 309.8 1005.23 286.5C1005.28 274.417 1001.66 260.873 994.549 246.5C985.854 228.93 974.683 217.613 957.5 208.968C937.831 199.072 914.233 195.507 886 198.167ZM1128.46 198.112C1099.56 201.153 1076.12 213.448 1060.89 233.548C1055.42 240.762 1048.32 256.337 1045.31 267.723C1037.92 295.65 1047.01 326.834 1069.06 349.237C1075.41 355.682 1078.25 357.716 1086.09 361.422C1097.26 366.701 1106.99 369.565 1120.19 371.453C1128.63 372.66 1130.82 372.646 1137.14 371.338C1146.96 369.305 1156.17 365.717 1161.62 361.807C1165.64 358.922 1172.45 350.014 1176 343C1176.7 341.625 1177.42 340.33 1177.6 340.122C1178.56 339.008 1213.74 362.508 1227.5 373.453C1269.69 407.018 1289 446.909 1289 500.525V511.128L1296.35 504.472C1306.65 495.141 1318.18 487.121 1330.05 481.023C1340.18 475.821 1340.21 475.794 1339.56 472.652C1335.41 452.538 1334.53 424.077 1337.45 404.5C1342.68 369.386 1355.41 336.019 1376.05 303.275C1377.27 301.336 1377.25 300.886 1375.86 299.775C1374.99 299.074 1368.93 294.175 1362.39 288.888C1301.96 240.032 1220.98 203.694 1160 198.112Z" />
    </svg>
  );
}

function Button({ 
  href, 
  children, 
  variant = "primary",
  ariaLabel
}: { 
  href: string; 
  children: React.ReactNode; 
  variant?: "primary" | "secondary";
  ariaLabel: string;
}) {
  const baseClasses = "brutal-border brutal-shadow flex h-16 items-center justify-center px-8 font-display text-lg font-black transition-all outline-none focus-visible:-translate-x-1 focus-visible:-translate-y-1 focus-visible:shadow-brutal-lg focus-visible:ring-[4px] focus-visible:ring-black focus-visible:ring-offset-2 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg active:translate-x-0 active:translate-y-0 active:shadow-none active:scale-[0.98]";
  
  const variants = {
    primary: "bg-accent-1",
    secondary: "bg-neutral-bg hover:bg-accent-2 focus-visible:bg-accent-2"
  };

  return (
    <a href={href} className={`${baseClasses} ${variants[variant]}`} aria-label={ariaLabel}>
      {children}
    </a>
  );
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <main className="relative min-h-screen w-full flex flex-col bg-neutral-bg">
      {/* Fixed Background Brand Mark */}
      <div className="fixed -top-[25%] -right-32 z-0 pointer-events-none opacity-[0.08] text-neutral-fg">
        <NabeshimaMon 
          className="h-[600px] w-[600px] md:h-[1200px] md:w-[1200px] rotate-12" 
          aria-hidden="true" 
        />
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden p-6 md:p-12">
        {/* Hero Background Drenched Block */}
        <div className="absolute left-0 top-0 h-full w-full bg-primary split-diagonal lg:w-[45%] lg:split-diagonal transition-all duration-300" />
        
        {/* Background Texture - Dot Pattern */}
        <div className="absolute inset-0 bg-dot-pattern opacity-[0.17] pointer-events-none z-0" />

        <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1.1fr_400px] lg:items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-10">
            <div className="animate-pop-up stagger-1">
              <h1 className="text-fluid-display font-black text-neutral-fg">
                LUCAS
                <br />
                NABE
                <br />
                SIMA
              </h1>
            </div>

            <div className="animate-pop-up stagger-2 max-w-lg">
              <p className="font-heading text-xl font-medium leading-relaxed md:text-2xl text-neutral-fg">
                Full Stack Developer building robust systems and high-impact interfaces. 
                From <span className="underline decoration-primary decoration-4 underline-offset-8 font-bold">C# & Postgres</span> backends to <span className="underline decoration-accent-2 decoration-4 underline-offset-8 font-bold">React-driven</span> frontend experiences.
              </p>
            </div>

            <div className="animate-pop-up stagger-3 flex flex-wrap gap-4">
              <Button href="#projects" ariaLabel="View my personal projects">VIEW PROJECTS</Button>
              <Button href="/cv.pdf" variant="secondary" ariaLabel="Download my CV as a PDF">GET CV</Button>
            </div>
          </div>

          {/* Hero Image / Graphic - Enhanced Sandwich System */}
          <div className="animate-pop-up stagger-4 relative flex items-center justify-center lg:justify-end px-4 md:px-0">
            <div className="relative h-[380px] w-full max-w-[380px] md:h-[480px] md:max-w-[480px]">
              <div className="brutal-border absolute inset-0 -rotate-6 bg-accent-2 opacity-50" />
              <div className="brutal-border absolute inset-0 rotate-6 bg-primary" />
              <div className="brutal-border absolute inset-0 -rotate-3 bg-accent-1" />
              <div className="brutal-border absolute inset-0 rotate-0 overflow-hidden bg-neutral-bg">
                <div className="flex h-full w-full items-center justify-center bg-neutral-fg/5">
                  <Image
                    src="/next.svg"
                    alt="Lucas Nabesima"
                    fill
                    className="object-cover opacity-20 grayscale transition-all hover:grayscale-0 hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
                </div>
              </div>

              {/* Sticker Stack */}
              <div className="absolute -right-6 -top-10 z-30">
                <div 
                  className="brutal-border brutal-shadow animate-float bg-accent-2 px-6 py-3 font-display text-base font-black relative z-20"
                  style={{ "--rotation": "-12deg" } as React.CSSProperties}
                >
                  LEVEL UP
                </div>
                <div 
                  className="brutal-border brutal-shadow animate-float bg-primary px-6 py-3 font-display text-base font-black text-white absolute top-8 -left-4 z-10"
                  style={{ "--rotation": "8deg", animationDelay: "-1.5s" } as React.CSSProperties}
                >
                  FULL STACK
                </div>
              </div>

              {/* Floating Mon Sticker */}
              <div 
                className="brutal-border brutal-shadow animate-float absolute -bottom-8 -left-8 z-30 flex h-20 w-20 items-center justify-center bg-accent-1 md:h-24 md:w-24"
                style={{ "--rotation": "-15deg", animationDelay: "-0.8s" } as React.CSSProperties}
              >
                <NabeshimaMon className="h-12 w-12 md:h-16 md:w-16" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WORKS SECTION - Drenched Background with Texture */}
      <section id="projects" className="relative w-full bg-accent-2 flex flex-col border-t-[4px] border-black overflow-hidden">
        {/* Background Texture - Only for this section */}
        <div className="absolute inset-0 bg-dot-pattern opacity-[0.1] pointer-events-none z-0" />

        {/* Section Header - Blueprint Style */}
        <div className="relative w-full pt-16 pb-8 px-6 md:px-12 border-b-[4px] border-black bg-neutral-bg/20 backdrop-blur-sm z-10">
          <div className="flex flex-col">
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-primary">
              [ 02 // PROJECT_MODULE ]
            </span>
            <h2 className="text-6xl md:text-[8vw] font-black text-neutral-fg leading-none tracking-tighter animate-pop-up">
              WORKS
            </h2>
          </div>
          <div className="absolute bottom-4 right-6 md:right-12 text-right">
            <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-60 block">
              Total_Projects: {projects.length.toString().padStart(2, '0')}
            </span>
            <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-40 block">
              Status: SYSTEM_OPERATIONAL
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col w-full">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
              onClick={(p) => setSelectedProject(p)} 
            />
          ))}
        </div>

        {/* Structural Footer Line */}
        <div className="w-full h-[4px] bg-black" />
      </section>

      {/* 3. NARRATIVE MODAL */}
      <NarrativeModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      {/* Decorative Label */}
      <div className="fixed bottom-8 left-8 hidden lg:block z-50">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-neutral-fg/40">
          Est. 2026 // Based in Brazil
        </p>
      </div>
    </main>
  );
}
