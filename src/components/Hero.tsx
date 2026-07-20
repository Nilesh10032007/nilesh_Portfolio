import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Brain, Sparkles, MapPin, ExternalLink, Github, Linkedin } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [localTime, setLocalTime] = useState("");

  // Running local clock (Jaipur / India Standard Time or user system time)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format as 12-hour clock with seconds
      const formatted = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setLocalTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // HTML5 Interactive Particle Physics Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const particles: Particle[] = [];
    const particleCount = Math.min(45, Math.floor(width / 30));
    const mouse = { x: -1000, y: -1000, radius: 140 };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseRadius: number;
      radius: number;
      color: string;
      alpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.baseRadius = Math.random() * 8 + 4;
        this.radius = this.baseRadius;
        this.color = "#A90E02"; // Milano Red
        this.alpha = Math.random() * 0.12 + 0.05; // Soft opacity
      }

      update() {
        // Move
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off walls
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse attraction/repulsion physics
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          // Push away from mouse
          this.x -= Math.cos(angle) * force * 3;
          this.y -= Math.sin(angle) * force * 3;
          // Temporarily grow particle
          this.radius = this.baseRadius + force * 12;
          this.alpha = Math.min(0.5, 0.12 + force * 0.4);
        } else {
          // Shrink back to normal
          if (this.radius > this.baseRadius) this.radius -= 0.5;
          if (this.alpha > 0.12) this.alpha -= 0.01;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.globalAlpha = this.alpha;
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
        context.restore();
      }
    }

    // Initialize
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      if (!canvas || !container) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.save();
            ctx.globalAlpha = (120 - dist) / 120 * 0.05;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "#A90E02";
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Update and Draw particles
      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      resizeObserver.disconnect();
    };
  }, []);

  const titleWords = PERSONAL_INFO.name.split(" ");

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-brand-cream select-none"
    >
      {/* Absolute canvas particles background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Decorative top grid coordinates to feel high-end */}
      <div className="absolute top-28 left-8 md:left-16 font-mono text-[10px] tracking-wider opacity-30 pointer-events-none hidden md:block">
        SYS_COORDINATES: [26.9124° N, 75.7873° E]
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 md:px-12 z-10 flex-grow flex flex-col justify-center">
        <div className="max-w-5xl">
          {/* Tagline / Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex items-center gap-2 mb-4 font-mono text-xs tracking-widest font-bold uppercase"
          >
            <Brain className="w-4 h-4 text-brand-red animate-pulse" />
            <span>{PERSONAL_INFO.title}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
            <span className="opacity-60 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {PERSONAL_INFO.location}
            </span>
          </motion.div>

          {/* Huge Display Name */}
          <h1 className="font-display font-black text-6xl sm:text-8xl md:text-[9.5rem] leading-[0.85] tracking-tighter mb-8 uppercase flex flex-col">
            <span className="overflow-hidden block">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block text-brand-red cursor-pointer-hover hover:text-stroke"
                data-cursor-text="HELLO"
              >
                {titleWords[0]}
              </motion.span>
            </span>
            <span className="overflow-hidden block">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block text-stroke hover:text-brand-red transition-all duration-300"
              >
                {titleWords[1]}
              </motion.span>
            </span>
          </h1>

          {/* Tagline / Bio summary */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-8 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="col-span-1 md:col-span-6 font-sans text-sm md:text-base text-brand-red/80 font-medium leading-relaxed max-w-md border-l-2 border-brand-red/30 pl-4"
            >
              {PERSONAL_INFO.tagline}
            </motion.div>

            {/* Quick stats / widgets */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="col-span-1 md:col-span-6 flex flex-wrap gap-4 font-mono text-xs text-brand-red"
            >
              <div className="bg-brand-red/5 border border-brand-red/10 px-4 py-3.5 rounded-2xl flex flex-col justify-between flex-grow min-w-[120px] shadow-sm">
                <span className="opacity-60 text-[9px] tracking-wider uppercase">JECRC CGPA</span>
                <span className="text-xl font-bold font-display tracking-tight text-brand-red mt-1">9.50 / 10</span>
              </div>
              
              <div className="bg-brand-red/5 border border-brand-red/10 px-4 py-3.5 rounded-2xl flex flex-col justify-between flex-grow min-w-[120px] shadow-sm">
                <span className="opacity-60 text-[9px] tracking-wider uppercase">LOCAL TIME</span>
                <span className="text-xl font-bold font-display tracking-tight text-brand-red mt-1">{localTime || "10:21 AM"}</span>
              </div>

              <div className="bg-brand-red/5 border border-brand-red/10 px-4 py-3.5 rounded-2xl flex items-center gap-3 flex-grow min-w-[120px] shadow-sm">
                <div className="flex flex-col">
                  <span className="opacity-60 text-[9px] tracking-wider uppercase">SOCIAL CHANNELS</span>
                  <div className="flex gap-2.5 mt-2">
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:scale-110 transition-transform cursor-pointer-hover"
                      data-cursor-text="GITHUB PROFILE"
                    >
                      <Github className="w-4 h-4 text-brand-red" />
                    </a>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:scale-110 transition-transform cursor-pointer-hover"
                      data-cursor-text="LINKEDIN PROFILE"
                    >
                      <Linkedin className="w-4 h-4 text-brand-red" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Infinite Scrolling Marquee */}
      <div className="relative w-full border-y border-brand-red/15 py-3.5 bg-brand-red overflow-hidden select-none z-10 flex items-center">
        <div className="animate-marquee whitespace-nowrap flex items-center font-display font-black text-xs md:text-sm tracking-widest text-brand-cream uppercase">
          {Array(6).fill([
            "GENAI & LLMs", "LANGCHAIN", "RAG PIPELINES", "LANGGRAPH AGENTS", "REACT", "NEXT.JS", "FASTAPI", "DOCKER", "PYTORCH"
          ]).flat().map((skill, idx) => (
            <span key={idx} className="mx-6 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-brand-cream shrink-0" />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom section with Scroll Indicator */}
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center z-10 mt-6">
        <div className="font-mono text-[9px] opacity-50 flex items-center gap-1.5 uppercase">
          <span>PORTFOLIO FRAMEWORK: REACT + MOTION</span>
        </div>
        
        <button
          onClick={() => {
            document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-brand-red hover:opacity-80 transition-opacity cursor-pointer-hover group"
          data-cursor-text="SCROLL DOWN"
        >
          <span>DISCOVER MY WORK</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-8 h-8 rounded-full border border-brand-red/20 flex items-center justify-center bg-brand-red/5 group-hover:bg-brand-red group-hover:text-brand-cream transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
