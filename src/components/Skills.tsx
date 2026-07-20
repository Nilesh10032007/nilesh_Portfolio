import { useState } from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { SKILLS } from "../data";

// Helper to resolve lucide icons dynamically
const IconLoader = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

export default function Skills() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-20 bg-brand-cream text-brand-red overflow-hidden"
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#A90E0208_1px,transparent_1px),linear-gradient(to_bottom,#A90E0208_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase font-bold text-brand-red/60">
              <span className="w-8 h-[1px] bg-brand-red/60" />
              <span>SKILLS GRID</span>
            </div>
            <h2 className="font-display font-black text-4xl md:text-6xl tracking-tight uppercase leading-none">
              TECHNICAL <br />
              <span className="text-stroke hover:text-brand-red transition-colors duration-300">COMPETENCIES.</span>
            </h2>
          </div>
          
          <div className="max-w-xs font-mono text-xs text-brand-red/70 leading-relaxed uppercase">
            A comprehensive overview of my technological stacking, spanning large language models, system pipelines, and engineering deployment.
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: GenAI & LLM (spans 8 columns in desktop, high visual prominence) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-1 md:col-span-8 bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-brand-red/35 transition-all duration-300 hover:shadow-md relative overflow-hidden group"
            onMouseEnter={() => setHoveredIndex(0)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Visual background decor */}
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-brand-red/5 blur-2xl group-hover:bg-brand-red/10 transition-colors" />

            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center">
                <div className="w-12 h-12 rounded-2xl bg-brand-red/10 border border-brand-red/15 flex items-center justify-center">
                  <IconLoader name="Brain" className="w-6 h-6 text-brand-red" />
                </div>
                <span className="font-mono text-[9px] font-black uppercase text-brand-red bg-brand-red/10 px-2 py-1 rounded">SPECIALIST</span>
              </div>
              <div>
                <h3 className="font-display font-black text-2xl uppercase tracking-wider">{SKILLS[0].title}</h3>
                <p className="font-sans text-xs text-brand-red/70 mt-1">Design and tuning of retrieval augmentation systems, conversational multi-agents, and vector indexing pipelines.</p>
              </div>

              <div className="h-[1px] bg-brand-red/10 w-full my-4" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {SKILLS[0].skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2.5 bg-brand-cream border border-brand-red/10 p-3 rounded-xl hover:border-brand-red/30 transition-colors">
                    <Icons.Cpu className="w-3.5 h-3.5 text-brand-red/60" />
                    <span className="font-mono text-xs font-bold text-brand-red">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center font-mono text-[9px] opacity-40">
              <span>RAG BENCHMARKS: OPTIMAL</span>
              <span>LANGCHAIN • CHROMA • FAISS</span>
            </div>
          </motion.div>

          {/* Card 2: AI / ML Tools (spans 4 columns in desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-1 md:col-span-4 bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 flex flex-col justify-between hover:border-brand-red/35 transition-all duration-300 hover:shadow-md relative overflow-hidden group"
            onMouseEnter={() => setHoveredIndex(1)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-red/10 border border-brand-red/15 flex items-center justify-center">
                <IconLoader name="Cpu" className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h3 className="font-display font-black text-xl uppercase tracking-wider">{SKILLS[1].title}</h3>
                <p className="font-sans text-xs text-brand-red/70 mt-1">Model fine-tuning, training paradigms, and spaces integration.</p>
              </div>

              <div className="h-[1px] bg-brand-red/10 w-full" />

              <div className="flex flex-col gap-2 pt-2">
                {SKILLS[1].skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex justify-between items-center text-xs">
                    <span className="font-sans font-semibold">{skill}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 font-mono text-[9px] opacity-40 text-right">
              PYTORCH • HUGGINGFACE
            </div>
          </motion.div>

          {/* Card 3: Web Development (spans 6 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-1 md:col-span-6 bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 flex flex-col justify-between hover:border-brand-red/35 transition-all duration-300 hover:shadow-md relative overflow-hidden group"
            onMouseEnter={() => setHoveredIndex(2)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-red/10 border border-brand-red/15 flex items-center justify-center">
                <IconLoader name="CodeXml" className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h3 className="font-display font-black text-xl uppercase tracking-wider">{SKILLS[2].title}</h3>
                <p className="font-sans text-xs text-brand-red/70 mt-1">Writing optimized server engines, reactive modular single-page architectures, and container orchestration.</p>
              </div>

              <div className="h-[1px] bg-brand-red/10 w-full" />

              <div className="flex flex-wrap gap-2 pt-2">
                {SKILLS[2].skills.map((skill, sIdx) => (
                  <span key={sIdx} className="font-mono text-[10px] text-brand-red bg-brand-cream border border-brand-red/10 px-2.5 py-1 rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 font-mono text-[9px] opacity-40">
              FASTAPI • NODE.JS • DOCKER
            </div>
          </motion.div>

          {/* Card 4: Databases (spans 3 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-1 md:col-span-3 bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 flex flex-col justify-between hover:border-brand-red/35 transition-all duration-300 hover:shadow-md relative overflow-hidden group"
            onMouseEnter={() => setHoveredIndex(3)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-red/10 border border-brand-red/15 flex items-center justify-center">
                <IconLoader name="Database" className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h3 className="font-display font-black text-xl uppercase tracking-wider">{SKILLS[3].title}</h3>
                <p className="font-sans text-xs text-brand-red/70 mt-1">Schema architectures, structured schemas, and scalable storage layers.</p>
              </div>

              <div className="h-[1px] bg-brand-red/10 w-full" />

              <div className="flex flex-col gap-1.5 pt-2">
                {SKILLS[3].skills.map((skill, sIdx) => (
                  <span key={sIdx} className="font-mono text-xs font-semibold flex items-center gap-1.5">
                    <Icons.CheckCircle2 className="w-3 h-3 text-brand-red/60" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 font-mono text-[9px] opacity-40">
              RELATIONAL & NOSQL
            </div>
          </motion.div>

          {/* Card 5: Languages (spans 3 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-1 md:col-span-3 bg-brand-red/5 border border-brand-red/15 rounded-3xl p-6 flex flex-col justify-between hover:border-brand-red/35 transition-all duration-300 hover:shadow-md relative overflow-hidden group"
            onMouseEnter={() => setHoveredIndex(4)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-red/10 border border-brand-red/15 flex items-center justify-center">
                <IconLoader name="Terminal" className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h3 className="font-display font-black text-xl uppercase tracking-wider">{SKILLS[4].title}</h3>
                <p className="font-sans text-xs text-brand-red/70 mt-1">Core programming algorithms and high-level syntaxes.</p>
              </div>

              <div className="h-[1px] bg-brand-red/10 w-full" />

              <div className="flex flex-col gap-1.5 pt-2">
                {SKILLS[4].skills.map((skill, sIdx) => (
                  <span key={sIdx} className="font-mono text-xs font-semibold flex items-center gap-1.5">
                    <Icons.Sparkles className="w-3 h-3 text-brand-red/60" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 font-mono text-[9px] opacity-40">
              PYTHON • TS • C++
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
