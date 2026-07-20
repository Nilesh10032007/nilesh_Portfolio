import { motion } from "motion/react";
import { Briefcase, ArrowUpRight, Calendar, Building2, CheckSquare } from "lucide-react";
import { EXPERIENCES } from "../data";

export default function Experience() {
  return (
    <section
      id="timeline"
      className="relative min-h-screen w-full py-20 bg-brand-red text-brand-cream overflow-hidden"
    >
      {/* Decorative vertical line in the background */}
      <div className="absolute left-[5%] md:left-[50%] top-0 w-[1px] h-full bg-brand-cream/15 pointer-events-none z-0" />

      {/* Large background watermark */}
      <div className="absolute -left-16 bottom-10 font-display font-black text-[12rem] md:text-[20rem] leading-none text-stroke-cream opacity-[0.03] select-none pointer-events-none">
        WORK
      </div>

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        <div className="flex flex-col items-start md:items-center text-left md:text-center space-y-4 mb-16">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-brand-cream/60">
            <span className="w-8 h-[1px] bg-brand-cream/60" />
            <span>JOURNEY / CHRONOLOGY</span>
          </div>
          <h2 className="font-display font-black text-4xl md:text-6xl tracking-tight leading-none uppercase text-brand-cream">
            PROFESSIONAL <br />
            <span className="text-brand-cream/50 font-sans font-light italic">experience.</span>
          </h2>
        </div>

        {/* Timeline nodes */}
        <div className="space-y-16 relative">
          {EXPERIENCES.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={exp.id}
                className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative`}
              >
                {/* Timeline node dot in the center for desktop, left-side for mobile */}
                <div className="absolute left-[5%] md:left-[50%] top-1.5 -translate-x-[50%] w-3 h-3 rounded-full bg-brand-cream border-4 border-brand-red z-10 hidden md:block" />

                {/* Left Side (For even, it is details; for odd, empty/meta) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`col-span-1 md:col-span-5 ${
                    isEven ? "md:text-right" : "md:order-last md:text-left"
                  } pl-10 md:pl-0 space-y-3`}
                >
                  <div className={`flex items-center gap-2 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                    <Calendar className="w-4 h-4 text-brand-cream/60" />
                    <span className="font-mono text-xs text-brand-cream/60 tracking-wider uppercase">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl uppercase tracking-wider text-brand-cream">
                    {exp.role}
                  </h3>

                  <div className={`flex items-center gap-2 ${isEven ? "md:justify-end" : "md:justify-start"} font-sans text-base font-bold text-brand-cream/80`}>
                    <Building2 className="w-4 h-4 text-brand-cream/70" />
                    <span>{exp.company}</span>
                  </div>

                  {exp.link && (
                    <div className={`flex ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] bg-brand-cream/10 border border-brand-cream/25 hover:bg-brand-cream hover:text-brand-red transition-all px-3 py-1.5 rounded-lg cursor-pointer-hover"
                        data-cursor-text="VISIT SITE"
                      >
                        ORGANIZATION
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </motion.div>

                {/* Empty spacer in grid */}
                <div className="hidden md:block md:col-span-2" />

                {/* Right Side (Detailed descriptions and bullet points) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="col-span-1 md:col-span-5 pl-10 md:pl-0 space-y-4"
                >
                  <p className="font-sans text-sm md:text-base text-brand-cream/85 font-medium leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {exp.bulletPoints.map((point, pIdx) => (
                      <li key={pIdx} className="flex gap-2.5 items-start font-sans text-xs md:text-sm text-brand-cream/70 leading-relaxed">
                        <CheckSquare className="w-4 h-4 text-brand-cream/80 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
