import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data";

const NAV_ITEMS = [
  { label: "HERO", id: "hero" },
  { label: "ABOUT", id: "about" },
  { label: "SKILLS", id: "skills" },
  { label: "WORK", id: "timeline" },
  { label: "PROJECTS", id: "projects" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollPosition = window.scrollY + 300;
      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Main Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 px-6 py-4 md:px-12 flex justify-between items-center ${
          scrolled ? "backdrop-blur-md bg-brand-cream/80 border-b border-brand-red/10 py-3" : "bg-transparent"
        }`}
      >
        <button
          onClick={() => scrollToSection("hero")}
          className="font-display font-bold text-lg tracking-wider text-brand-red cursor-pointer-hover group flex items-center gap-1"
          data-cursor-text="HOME"
        >
          <span>NILESH</span>
          <span className="font-mono text-xs text-brand-cream bg-brand-red px-1.5 py-0.5 rounded ml-1 group-hover:bg-brand-dark transition-colors">C.</span>
        </button>

        {/* Desktop Top Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-brand-red/5 border border-brand-red/15 rounded-full p-1.5 backdrop-blur-sm">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-widest transition-colors cursor-pointer-hover ${
                activeSection === item.id ? "text-brand-cream" : "text-brand-red hover:text-brand-dark"
              }`}
              data-cursor-text={`GO TO ${item.label}`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 bg-brand-red rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Let's Talk CTA button */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-center gap-1.5 bg-brand-red text-brand-cream px-5 py-2 rounded-full font-mono text-xs font-bold tracking-widest hover:bg-brand-dark transition-all border border-brand-red cursor-pointer-hover group"
            data-cursor-text="HIRE ME"
          >
            LET'S TALK
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-brand-red/30 text-brand-red cursor-pointer-hover bg-brand-cream/50 backdrop-blur-sm"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-x-0 top-0 pt-24 pb-8 px-6 bg-brand-cream border-b border-brand-red/20 z-30 flex flex-col gap-6 md:hidden shadow-2xl"
        >
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-left font-display font-bold text-3xl tracking-wide flex items-center justify-between ${
                  activeSection === item.id ? "text-brand-red" : "text-brand-red/40"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs opacity-50">0{idx + 1}</span>
              </button>
            ))}
          </div>

          <div className="h-[1px] bg-brand-red/10 w-full my-2" />

          <div className="flex justify-between items-center font-mono text-xs">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="text-brand-red hover:underline"
            >
              GITHUB
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-brand-red hover:underline"
            >
              LINKEDIN
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-brand-cream bg-brand-red px-3 py-1 rounded-full font-bold"
            >
              LET'S TALK
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
