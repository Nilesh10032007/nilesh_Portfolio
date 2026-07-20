import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, ArrowUpRight, Github, Trophy, CheckSquare, Sparkles, X } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full py-20 bg-brand-cream text-brand-red overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase font-bold text-brand-red/60">
              <span className="w-8 h-[1px] bg-brand-red/60" />
              <span>CRAFT & BUILDS</span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-6xl tracking-tight uppercase leading-none">
              DURABLE <br />
              <span className="text-stroke hover:text-brand-red transition-all duration-300">INTEGRATIONS.</span>
            </h2>
          </div>
          
          <div className="max-w-xs font-mono text-xs text-brand-red/70 leading-relaxed uppercase">
            A showcasing of systems engineered using retrieval strategies, multi-agent planners, and high-performance frontend interfaces.
          </div>
        </div>

        {/* Projects Listing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => {
            const isHovered = hoveredProjectId === project.id;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-brand-red/35 transition-all duration-300 relative group overflow-hidden"
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
              >
                {/* Accent hover background wash */}
                <div className="absolute inset-0 bg-brand-red/[0.02] translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none" />

                <div className="space-y-6 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-brand-red/10 border border-brand-red/15 flex items-center justify-center shrink-0">
                      <FolderGit2 className="w-6 h-6 text-brand-red" />
                    </div>

                    {project.accolade && (
                      <div className="bg-brand-red text-brand-cream font-mono text-[8px] md:text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                        <Trophy className="w-3 h-3 text-brand-cream shrink-0" />
                        <span>{project.accolade.split(" - ")[0]}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display font-black text-2xl uppercase tracking-wider group-hover:text-brand-red transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs text-brand-red/70 mt-1 uppercase tracking-wider font-semibold">
                      {project.role}
                    </p>
                    <p className="font-sans text-sm text-brand-red/80 mt-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack row */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9px] font-bold text-brand-red bg-brand-cream border border-brand-red/10 px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-brand-red/10 flex justify-between items-center relative z-10">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="font-mono text-xs font-bold tracking-widest text-brand-red hover:underline cursor-pointer-hover"
                    data-cursor-text="VIEW SPECS"
                  >
                    SPECS & INSIGHTS
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full border border-brand-red/15 flex items-center justify-center bg-brand-cream hover:bg-brand-red hover:text-brand-cream transition-all cursor-pointer-hover shrink-0"
                    data-cursor-text="CODEBASE"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Spec Modal Drawer Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-end bg-brand-dark/40 backdrop-blur-sm p-4"
            >
              {/* Tap backdrop to close */}
              <div className="absolute inset-0" onClick={() => setSelectedProject(null)} />

              <motion.div
                initial={{ x: "100%", opacity: 0.9 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0.9 }}
                transition={{ type: "spring", damping: 28, stiffness: 220 }}
                className="w-full max-w-2xl h-full bg-brand-cream border-l border-brand-red/20 flex flex-col justify-between p-6 md:p-12 relative overflow-y-auto shadow-2xl z-10"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full border border-brand-red/15 flex items-center justify-center text-brand-red hover:bg-brand-red hover:text-brand-cream transition-colors cursor-pointer-hover"
                  data-cursor-text="CLOSE"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-8 pt-6">
                  {/* Category */}
                  <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase font-bold text-brand-red/50">
                    <Sparkles className="w-4 h-4 text-brand-red" />
                    <span>SYSTEM ANALYSIS SPECS</span>
                  </div>

                  {/* Title / Accolade */}
                  <div>
                    <h3 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tighter text-brand-red leading-none">
                      {selectedProject.title}
                    </h3>
                    <p className="font-sans text-sm text-brand-red/60 mt-1 uppercase tracking-wider font-black">
                      ROLE: {selectedProject.role}
                    </p>
                    
                    {selectedProject.accolade && (
                      <div className="inline-flex items-center gap-1.5 bg-brand-red text-brand-cream font-mono text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider mt-4 shadow-sm border border-brand-red">
                        <Trophy className="w-3.5 h-3.5 text-brand-cream shrink-0" />
                        <span>{selectedProject.accolade}</span>
                      </div>
                    )}
                  </div>

                  {/* Detailed Description */}
                  <p className="font-sans text-base sm:text-lg text-brand-red/90 leading-relaxed font-medium border-l-2 border-brand-red/30 pl-4">
                    {selectedProject.detailedDescription}
                  </p>

                  <div className="h-[1px] bg-brand-red/10 w-full" />

                  {/* Key Highlights */}
                  <div className="space-y-4">
                    <span className="font-mono text-[10px] text-brand-red/50 tracking-wider uppercase block">
                      CORE PIPELINE HIGHLIGHTS
                    </span>
                    <ul className="space-y-3">
                      {selectedProject.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex gap-3 items-start font-sans text-sm text-brand-red/80 leading-relaxed">
                          <CheckSquare className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies utilized */}
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] text-brand-red/50 tracking-wider uppercase block">
                      TECHNOLOGY BLUEPRINT
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-xs text-brand-cream bg-brand-red border border-brand-red/15 px-3 py-1 rounded-xl font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer specs / call */}
                <div className="mt-12 pt-6 border-t border-brand-red/10 flex items-center justify-between">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-brand-red text-brand-cream px-6 py-3 rounded-full font-mono text-xs font-bold tracking-widest hover:bg-brand-dark transition-all border border-brand-red cursor-pointer-hover group"
                    data-cursor-text="REPOS"
                  >
                    EXPLORE CODE
                    <Github className="w-4 h-4" />
                  </a>

                  <span className="font-mono text-[10px] opacity-40">NILESH CHOUDHARY • 2026</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
