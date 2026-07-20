import { motion } from "motion/react";
import { BookOpen, GraduationCap, Trophy, Cpu, Milestone } from "lucide-react";
import { PERSONAL_INFO, EDUCATION } from "../data";

export default function About() {
  const words = PERSONAL_INFO.bio.split(" ");

  // Stagger wrapper for the bio words
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.02,
      },
    },
  };

  const wordVariants = {
    hidden: { y: "40%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center py-20 bg-brand-red text-brand-cream overflow-hidden"
    >
      {/* Decorative large text stroke background */}
      <div className="absolute -right-16 top-10 font-display font-black text-[12rem] md:text-[20rem] leading-none text-stroke-cream opacity-[0.03] select-none pointer-events-none">
        ABOUT
      </div>

      <div className="container mx-auto px-6 md:px-12 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Staggered text bio */}
          <div className="col-span-1 lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-brand-cream/60">
              <span className="w-8 h-[1px] bg-brand-cream/60" />
              <span>WHO AM I</span>
            </div>

            <h2 className="font-display font-black text-4xl md:text-6xl tracking-tight leading-none uppercase">
              DECODING INTELLIGENCE <br />
              <span className="text-brand-cream/50 font-sans font-light italic">through code.</span>
            </h2>

            {/* Paragraph with word-by-word scroll-trigger style reveal */}
            <motion.p
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="font-sans text-lg md:text-xl leading-relaxed text-brand-cream/90 font-medium max-w-2xl flex flex-wrap gap-x-1.5 gap-y-1"
            >
              {words.map((word, idx) => (
                <motion.span key={idx} variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              ))}
            </motion.p>

            <div className="h-[1px] bg-brand-cream/10 w-full" />

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-cream/10 flex items-center justify-center shrink-0 border border-brand-cream/20">
                  <Cpu className="w-5 h-5 text-brand-cream" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base uppercase">AI Alignment</h4>
                  <p className="font-sans text-xs text-brand-cream/70 mt-1 leading-relaxed">
                    Building robust, hallucination-free retrieval pipelines grounded on enterprise data sources.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-cream/10 flex items-center justify-center shrink-0 border border-brand-cream/20">
                  <Trophy className="w-5 h-5 text-brand-cream" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base uppercase">Systems Craft</h4>
                  <p className="font-sans text-xs text-brand-cream/70 mt-1 leading-relaxed">
                    Synthesizing modern Fullstack architectures that scale efficiently and deliver fluid user experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Elegant Education Card / Timeline */}
          <div className="col-span-1 lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-brand-dark/20 border border-brand-cream/15 p-6 md:p-8 rounded-3xl backdrop-blur-md relative"
            >
              {/* Badge */}
              <div className="absolute -top-3 right-6 bg-brand-cream text-brand-red px-3 py-1 rounded-full font-mono text-[9px] font-black uppercase tracking-wider">
                CURRENT EXP
              </div>

              <h3 className="font-display font-black text-xl tracking-wider uppercase mb-6 flex items-center gap-2 text-brand-cream">
                <GraduationCap className="w-5 h-5" />
                ACADEMICS & ROOTS
              </h3>

              {EDUCATION.map((edu, index) => (
                <div key={index} className="space-y-4">
                  <div>
                    <span className="font-mono text-xs text-brand-cream/50 block uppercase tracking-wider">
                      {edu.period}
                    </span>
                    <h4 className="font-display font-bold text-lg text-brand-cream mt-1">
                      {edu.degree}
                    </h4>
                    <p className="font-sans text-sm text-brand-cream/80 mt-1">
                      {edu.institution}, {edu.location}
                    </p>
                  </div>

                  <div className="bg-brand-cream/5 border border-brand-cream/10 p-4 rounded-2xl flex justify-between items-center mt-4">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-brand-cream/70" />
                      <span className="font-sans text-xs text-brand-cream/80 font-medium">Cumulative Score:</span>
                    </div>
                    <span className="font-mono text-sm font-bold text-brand-cream">{edu.grade}</span>
                  </div>
                </div>
              ))}

              <div className="h-[1px] bg-brand-cream/10 w-full my-6" />

              <div className="space-y-3">
                <span className="font-mono text-[10px] text-brand-cream/50 tracking-wider uppercase block">
                  FOCUS FIELDS & INTERESTS
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Agentic Workflows", "Vector DB Embeddings", "RAG Pipeline Grounding", "Fullstack Node.js", "Docker Deployments", "API Gateways"].map((field) => (
                    <span
                      key={field}
                      className="font-mono text-[10px] text-brand-cream border border-brand-cream/20 bg-brand-cream/5 px-2.5 py-1 rounded-lg hover:bg-brand-cream hover:text-brand-red transition-all duration-300"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Simple Graphic: Custom Combo badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex items-center justify-between p-4 bg-brand-cream text-brand-red rounded-2xl border border-brand-cream/25 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-red text-brand-cream flex items-center justify-center font-display font-black text-xs">
                  04
                </div>
                <div>
                  <span className="font-mono text-[9px] opacity-60 block tracking-wider uppercase leading-none">THEME COLORWAY</span>
                  <span className="font-display font-black text-sm uppercase leading-none tracking-tight">MILANO RED / LEMON CHIFFON</span>
                </div>
              </div>
              <Milestone className="w-5 h-5 opacity-40 shrink-0" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
