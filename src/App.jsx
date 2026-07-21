import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import DotField from './components/DotField';
import StaggeredMenu from './components/StaggeredMenu';
import SplitText from './components/SplitText';
import BorderGlow from './components/BorderGlow';
import SpotlightCard from './components/SpotlightCard';
import ScrollFloat from './components/ScrollFloat';
import ProjectAccordion from './components/ProjectAccordion';
import SkillSection from './components/SkillSection';
import TestimonialSection from './components/TestimonialSection';
import LoadingScreen from './components/LoadingScreen';
import { AnimatePresence } from 'framer-motion';
import { Button } from './components/ui/button';
import { SmoothCursor } from './components/ui/smooth-cursor';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import {
  Cube,
  GlobeHemisphereWest,
  Database,
  Robot,
  GithubLogo,
  LinkedinLogo,
  Code,
  LockKey,
  GitBranch,
  Sparkle,
  Hexagon,
  CodeBlock,
  Cloud,
  HardDrives,
  Folder,
  Key,
  ShieldCheck,
  ArrowUp,
  EnvelopeSimple
} from "@phosphor-icons/react";

if (typeof window !== 'undefined' && !window.__lenis) {
  window.__lenis = new Lenis({ anchors: true });
}

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  { label: 'Skills', ariaLabel: 'View skills section', link: '#skills' },
  { label: 'Projects', ariaLabel: 'View projects section', link: '#projects' },
  { label: 'Events', ariaLabel: 'View Events section', link: '#events' },
  { label: 'Reviews', ariaLabel: 'View Reviews section', link: '#reviews' },
  { label: 'Contact', ariaLabel: 'Contact section', link: '#contact' }
];

const socialItems = [
  { label: 'GitHub', link: 'https://github.com/Nilesh10032007' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/nilesh-choudhary-5137ab229' }
];

const socialIconMap = {
  GitHub: GithubLogo,
  LinkedIn: LinkedinLogo
};


const newSkillsData = [
  {
    category: "GENAI & LLM",
    items: [
      { name: "LangChain", icon: Hexagon, color: "#43853d" },
      { name: "RAG Pipelines", icon: Cloud, color: "#007ACC" },
      { name: "Prompt Engineering", icon: CodeBlock, color: "#ffffff" },
      { name: "FAISS", icon: Database, color: "#a855f7" },
      { name: "LangGraph", icon: Robot, color: "#22d3ee" },
      { name: "Multi-Agent Systems", icon: Sparkle, color: "#eab308" }
    ]
  },
  {
    category: "AI / ML",
    items: [
      { name: "Hugging Face", icon: Hexagon, color: "#F59E0B" },
      { name: "OpenAI APIs", icon: Cloud, color: "#10B981" },
      { name: "Vector DBs", icon: Database, color: "#3B82F6" },
      { name: "PyTorch", icon: Hexagon, color: "#EE4C2C" },
      { name: "Reinforcement Learning", icon: Robot, color: "#88CE02" }
    ]
  },
  {
    category: "WEB DEV",
    items: [
      { name: "React.js", icon: CodeBlock, color: "#61DAFB" },
      { name: "Next.js", icon: CodeBlock, color: "#ffffff" },
      { name: "Node.js", icon: Hexagon, color: "#339933" },
      { name: "Express.js", icon: CodeBlock, color: "#ffffff" },
      { name: "FastAPI", icon: CodeBlock, color: "#009688" },
      { name: "Docker", icon: Cloud, color: "#0db7ed" },
      { name: "Vite", icon: Sparkle, color: "#646cff" },
      { name: "Tailwind CSS", icon: CodeBlock, color: "#38b2ac" }
    ]
  },
  {
    category: "DATABASES",
    items: [
      { name: "MongoDB", icon: Folder, color: "#47A248" },
      { name: "Supabase", icon: HardDrives, color: "#3ECF8E" },
      { name: "SQL", icon: Database, color: "#F29111" },
      { name: "PostgreSQL", icon: Database, color: "#336791" }
    ]
  },
  {
    category: "LANGUAGES",
    items: [
      { name: "Python", icon: CodeBlock, color: "#3776ab" },
      { name: "JavaScript", icon: CodeBlock, color: "#f7df1e" },
      { name: "TypeScript", icon: CodeBlock, color: "#3178c6" },
      { name: "C++", icon: CodeBlock, color: "#00599c" },
      { name: "SQL", icon: Database, color: "#F29111" }
    ]
  }
];

const projectItems = [
  {
    label: 'Fullstack • MERN',
    title: 'Eventum',
    description: 'A comprehensive, modern full-stack application enabling secure user registrations, reservation slots, live calendar booking, and transactional ticket verification via email OTP systems. Production grade utility.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    link: 'https://github.com/Nilesh10032007',
    liveLink: 'https://www.theeventum.com/',
    color: '#120F17',
    icon: GlobeHemisphereWest,
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80' }
  },
  {
    label: 'Data Extraction • Automation',
    title: 'CRM CSV Extractor',
    description: 'An intelligent CSV extraction and processing tool designed to automate CRM data workflows. Efficiently handles large datasets and streamlines data ingestion pipelines.',
    stack: ['React', 'Node.js', 'CSV Processing'],
    link: 'https://github.com/Nilesh10032007/crm-csv-extractor',
    liveLink: 'https://crm-csv-extractor.vercel.app/',
    color: '#120F17',
    icon: HardDrives,
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' }
  },
  {
    label: 'GenAI • RAG',
    title: 'Veda AI',
    description: 'A full-scale Generative AI medical translator that converts dense clinical health files and reports into highly readable summaries. Built with high-efficiency similarity lookups and localized grounding to eliminate hallucinations.',
    stack: ['FastAPI', 'LangChain', 'FAISS', 'React'],
    link: 'https://github.com/Nilesh10032007',
    liveLink: 'https://veda-ai-nu-three.vercel.app',
    color: '#120F17',
    icon: Robot,
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80' }
  },
  {
    label: 'Enterprise • Analytics',
    title: 'Industry IQ',
    description: 'An advanced enterprise analytics platform providing deep insights and monitoring for industrial operations, helping businesses track KPIs and optimize performance.',
    stack: ['React', 'Data Analytics', 'Dashboards'],
    link: 'https://github.com/Nilesh10032007/industryiq',
    color: '#120F17',
    icon: Sparkle,
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80' }
  },
  {
    label: 'Agentic AI • RL',
    title: 'CodeGuardian',
    description: 'An agentic environment designed to simulate clinical decisions, triage logic, and critical hospital triage workloads, allowing developer evaluations of LLM reasoning under high pressure. Deployed for Scaler x Meta PyTorch Hackathon.',
    stack: ['Python', 'LangGraph', 'PyTorch', 'LLMs'],
    link: 'https://github.com/Nilesh10032007',
    color: '#120F17',
    icon: ShieldCheck,
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80' }
  }
];

const MilestonesFlowItems = [
  {
    link: '#',
    text: 'HACKATHON WINNER',
    marqueeText: '|WINNER|✦|NATIONAL HEALTH HACKATHON|✦|JECRC|✦|',
    images: ['https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80']
  },
  {
    link: '#',
    text: 'OPEN-SOURCE',
    marqueeText: '|OPEN-SOURCE VALIDATOR|✦|NPM LIBRARY|✦|',
    images: ['https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80']
  },
  {
    link: '#',
    text: 'ACADEMIC EXCELLENCE',
    marqueeText: '|9.50 CGPA|✦|JECRC UNIVERSITY|✦|AI & DATA SCIENCE|✦|',
    images: ['https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80', 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80']
  }
];

const contactEmail = 'nilesh11cho@gmail.com';
const RESUME_VIEWS_ENDPOINT = '/api/resume-views';

function App() {
  const appRef = useRef(null);
  const dotFieldRef = useRef(null);
  const lanyardRef = useRef(null);
  const heroRef = useRef(null);
  const bioRef = useRef(null);
  const ctaRef = useRef(null);
  const skillsSectionRef = useRef(null);
  const skillsMenuRef = useRef(null);
  const skillsDividerRef = useRef(null);
  const winsSectionRef = useRef(null);
  const projectsGridSectionRef = useRef(null);
  const [resumeViews, setResumeViews] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' });

  useGSAP(
    () => {
      const lenis = window.__lenis;

      // Synchronize Lenis with GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);

      const lenisRaf = (time) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(lenisRaf);
      gsap.ticker.lagSmoothing(0);

      gsap.set([bioRef.current, ctaRef.current], { autoAlpha: 0, y: 32 });

      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      introTl
        .from(dotFieldRef.current, { autoAlpha: 0, duration: 1.1 })
        .from(lanyardRef.current, { autoAlpha: 0, x: 80, duration: 1.0 }, 0.15)
        .from(heroRef.current, { autoAlpha: 0, x: -36, duration: 0.85 }, 0.25)
        .to(bioRef.current, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.55)
        .to(ctaRef.current, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.65);

      gsap.to(lanyardRef.current, {
        y: 10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      const cleanupHandlers = [];

      gsap.set(skillsMenuRef.current, { autoAlpha: 0, y: 80 });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: skillsSectionRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse'
          }
        })
        .to(skillsMenuRef.current, { autoAlpha: 1, y: 0, duration: 0.95, ease: 'power3.out' });

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        const grid = projectsGridSectionRef.current
          ? projectsGridSectionRef.current.querySelector('.bento-section')
          : null;
        const cards = projectsGridSectionRef.current
          ? Array.from(projectsGridSectionRef.current.querySelectorAll('.card'))
          : [];

        if (grid) gsap.set(grid, { autoAlpha: 1, y: 0, scale: 1 });
        if (!cards.length) return;
        gsap.set(cards, { autoAlpha: 1, y: 0, scale: 1 });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const grid = projectsGridSectionRef.current
          ? projectsGridSectionRef.current.querySelector('.bento-section')
          : null;
        const cards = projectsGridSectionRef.current
          ? Array.from(projectsGridSectionRef.current.querySelectorAll('.card'))
          : [];

        if (!grid || !cards.length) return;

        gsap.set(grid, { autoAlpha: 0, y: 42, scale: 0.985 });
        gsap.set(cards, { autoAlpha: 0, y: 34, scale: 0.975, rotateZ: -0.75 });

        const tl = gsap.timeline({
          defaults: { duration: 1.15, ease: 'power3.out' },
          scrollTrigger: {
            trigger: projectsGridSectionRef.current,
            start: 'top 80%',
            end: '+=950',
            scrub: 1.35
          }
        });

        tl.to(grid, { autoAlpha: 1, y: 0, scale: 1 }, 0);
        tl.to(cards, { autoAlpha: 1, y: 0, scale: 1, rotateZ: 0, stagger: 0.1 }, 0.05);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => {
        cleanupHandlers.forEach(fn => fn());
        mm.revert();
        gsap.ticker.remove(lenisRaf);
        lenis.off('scroll', ScrollTrigger.update);
      };
    },
    { scope: appRef }
  );

  useGSAP(() => {
    if (!skillsDividerRef.current || !skillsSectionRef.current) return;

    gsap.set(skillsDividerRef.current, {
      rotate: 0,
      transformOrigin: '50% 50%',
      force3D: true
    });

    const tween = gsap.to(skillsDividerRef.current, {
      rotate: 360,
      ease: 'none',
      scrollTrigger: {
        trigger: skillsSectionRef.current,
        start: 'top 85%',
        end: 'bottom top',
        scrub: 1.8,
        invalidateOnRefresh: true
      }
    });

    ScrollTrigger.refresh();

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, { dependencies: [] });



  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setFormStatus({ state: 'submitting', message: '' });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        setFormStatus({ state: 'success', message: 'Message sent successfully!' });
        form.reset();
        setTimeout(() => setFormStatus({ state: 'idle', message: '' }), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setFormStatus({ state: 'error', message: 'Failed to send. Please try again.' });
      setTimeout(() => setFormStatus({ state: 'idle', message: '' }), 5000);
    }
  };

  useGSAP(() => {
    const eventItems = gsap.utils.toArray('.event-item');
    if (!eventItems.length) return;

    // "Skills like animation" uses scroll-scrubbing
    gsap.set(eventItems, { autoAlpha: 0, y: 50 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: eventItems[0].parentElement,
        start: 'top 95%',
        end: 'bottom 85%',
        scrub: 1
      }
    });

    tl.to(eventItems, {
      autoAlpha: 1,
      y: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power2.out'
    });

    ScrollTrigger.refresh();
  }, { scope: appRef, dependencies: [isMobile] });

  const handleScrollToTop = () => {
    const lenis = typeof window !== 'undefined' ? window.__lenis : null;

    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(0, { duration: 1.2 });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fetchCounterValue = async (options = {}) => {
    const response = await fetch(RESUME_VIEWS_ENDPOINT, {
      method: 'GET',
      cache: 'no-store',
      ...options,
    });
    if (!response.ok) {
      const error = new Error('Counter request failed');
      error.status = response.status;
      throw error;
    }
    const data = await response.json();
    if (!data || typeof data.value !== 'number') {
      throw new Error('Counter response invalid');
    }
    return data.value;
  };

  const handleResumeClick = async () => {
    try {
      const value = await fetchCounterValue({
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
      });
      setResumeViews(value);
    } catch (error) {
      // Ignore counter failures to avoid blocking downloads.
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    let isMounted = true;

    const loadResumeViews = async () => {
      try {
        const value = await fetchCounterValue();
        if (isMounted) {
          setResumeViews(value);
        }
      } catch (error) {
        if (isMounted) {
          setResumeViews(0);
        }
      }
    };

    loadResumeViews();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const criticalAssets = ['/profile.png', '/icons/AbstractShape.png'];
    criticalAssets.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const preloadAssets = ['/profile.png', '/icons/AbstractShape.png'];
    preloadAssets.forEach(src => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);
    });
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateMobileState = () => setIsMobile(mediaQuery.matches);
    updateMobileState();
    mediaQuery.addEventListener('change', updateMobileState);
    return () => mediaQuery.removeEventListener('change', updateMobileState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return undefined;
    }

    const body = document.body;
    const root = document.documentElement;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = root.style.overflow;

    if (isLoading) {
      body.style.overflow = 'hidden';
      root.style.overflow = 'hidden';
    } else {
      body.style.overflow = previousBodyOverflow;
      root.style.overflow = previousRootOverflow;
    }

    return () => {
      body.style.overflow = previousBodyOverflow;
      root.style.overflow = previousRootOverflow;
    };
  }, [isLoading]);

  const formattedResumeViews = resumeViews.toLocaleString();
  const milestonesItemsForView = isMobile
    ? MilestonesFlowItems.map(item => {
        if (item.text.toLowerCase().includes('eibs')) return { ...item, text: 'EIBS 2.0' };
        if (item.text.toLowerCase().includes('vibeathon')) return { ...item, text: 'VIBEATHON' };
        if (item.text.toLowerCase().includes('educhain')) return { ...item, text: 'EDUCHAIN S3' };
        if (item.text.toLowerCase().includes('hack')) return { ...item, text: 'HACKHERITAGE' };
        return item;
      })
    : MilestonesFlowItems;

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      {!isLoading && <SmoothCursor />}
      <div 
        ref={appRef} 
        id="me" 
        className={`w-full min-h-screen bg-white overflow-x-hidden relative max-w-[100vw] ${isLoading ? 'h-screen overflow-hidden' : ''}`}
      >
        <div ref={dotFieldRef} className="absolute inset-0 z-0">
          <DotField
            dotRadius={1.5}
            dotSpacing={14}
            bulgeStrength={67}
            glowRadius={160}
            sparkle
            waveAmplitude={0}
            cursorRadius={0}
            cursorForce={0.1}
            bulgeOnly
            gradientFrom="#A855F7"
            gradientTo="#5227FF"
            glowColor="transparent"
            faceImageSrc="/profile.png"
          />
        </div>

        <div className="absolute inset-0 z-20 pointer-events-none overflow-visible">
          <StaggeredMenu
            position="right"
            items={menuItems}
            socialItems={socialItems}
            displaySocials
            displayItemNumbering={false}
            menuButtonColor="#000000"
            changeMenuColorOnOpen={false}
            colors={['#B497CF', '#5227FF']}
            logoUrl="/path-to-your-logo.svg"
            accentColor="#5227FF"
            onMenuOpen={() => console.log('Menu opened')}
            onMenuClose={() => console.log('Menu closed')}
          />
        </div>

        <div className="relative z-10 min-h-[100svh] text-black pointer-events-none">
          <div className="mx-auto grid min-h-[100svh] w-full max-w-[1600px] grid-cols-1 lg:grid-cols-2">
          <div
            ref={heroRef}
            className="w-full min-h-[100svh] px-6 sm:px-8 md:px-10 flex flex-col justify-center items-center lg:items-start pointer-events-auto relative z-20"
          >
            <h1 className="mt-20 sm:mt-24 md:mt-48 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] text-center lg:text-left max-w-5xl mx-auto lg:mx-0 text-black pb-2">
              <SplitText
                text="NILESH CHOUDHARY"
                className=""
                delay={20}
                duration={1.0}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="inherit"
                onLetterAnimationComplete={handleAnimationComplete}
                showCallback
              />
            </h1>
            <div
              ref={bioRef}
              className="mt-4 sm:mt-2 ml-0 sm:ml-2 md:ml-4 pr-0 sm:pr-8 md:pr-24 text-[clamp(1rem,2.2vw,1.6rem)] text-black/70 max-w-3xl mx-auto lg:mx-0 leading-snug tracking-tight text-center sm:text-left"
            >
              <p className="font-semibold">
                GenAI & Fullstack Developer focused on <span style={{ color: '#5227FF' }}>RAG Pipelines</span>, <span style={{ color: '#5227FF' }}>AI Agents</span>, and <span style={{ color: '#5227FF' }}>Modern Web Apps</span>, bridging the gap between cutting-edge Artificial Intelligence and high-performance systems.
              </p>

              <div ref={ctaRef} className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 w-full">
                <div data-cta-btn className="w-full sm:w-auto">
                  <BorderGlow
                    className="!p-0 !rounded-full w-full sm:w-auto"
                    borderRadius={999}
                    backgroundColor="#ffffff"
                    colors={['#22d3ee', '#a855f7', '#f472b6']}
                    glowColor="265 85 70"
                    glowRadius={28}
                    glowIntensity={0.9}
                    fillOpacity={0.45}
                  >
                    <a
                      href="#"
                      download="resume.pdf"
                      className="pointer-events-auto"
                      onClick={handleResumeClick}
                    >
                      <Button
                        size="lg"
                        className="w-full sm:w-auto text-base px-8 h-12 rounded-full bg-black text-white border border-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/60"
                      >
                        Get Resume
                      </Button>
                    </a>
                  </BorderGlow>
                </div>
                <div className="pointer-events-auto inline-flex items-center gap-3">
                  {socialItems.map(item => {
                    const Icon = socialIconMap[item.label] || Code;
                    return (
                      <BorderGlow
                        key={item.label}
                        className="!p-0 !rounded-full w-12 h-12"
                        borderRadius={999}
                        backgroundColor="#ffffff"
                        colors={['#22d3ee', '#a855f7', '#f472b6']}
                        glowColor="265 85 70"
                        glowRadius={18}
                        glowIntensity={0.85}
                        fillOpacity={0.45}
                      >
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={item.label}
                          className="inline-flex h-full w-full items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-sm"
                        >
                          <Icon size={20} weight="bold" />
                        </a>
                      </BorderGlow>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
            <div className="pointer-events-auto relative hidden min-h-[100svh] items-center justify-center pl-20 pt-10 lg:flex">
              <div className="relative w-full max-w-[420px] aspect-square overflow-hidden rounded-[36px] border-[6px] border-white p-[8px] shadow-[0_0_0_2px_rgba(0,0,0,0.2),0_26px_56px_rgba(0,0,0,0.22)]">
                <img
                  src="/profile.png"
                  alt="Rakesh profile"
                  className="block w-full h-full rounded-[30px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section ref={skillsSectionRef} id="skills" className="relative z-30 min-h-[34svh] md:h-[56svh] bg-[#120F17] text-white flex items-center">
        <div ref={skillsMenuRef} className="w-full flex items-center justify-start px-6 md:px-10">
          <div className="flex w-full items-center justify-between">
            <ScrollFloat
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="top bottom"
              scrollEnd="bottom 50%"
              stagger={0.03}
              containerClassName="m-0"
              textClassName="text-left text-white uppercase font-extrabold tracking-tight text-[clamp(2.6rem,14vw,6.2rem)] md:text-[clamp(4rem,16vw,14rem)] leading-none whitespace-nowrap"
            >
              Skills
            </ScrollFloat>
            <img
              ref={skillsDividerRef}
              src="/icons/AbstractShape.png"
              alt="decorative shape"
              className="pointer-events-none w-[5.2rem] h-[5.2rem] md:w-[15rem] md:h-[15rem] lg:w-[17rem] lg:h-[17rem] -translate-x-2 md:-translate-x-6 lg:-translate-x-8 object-contain shrink-0"
            />
          </div>
        </div>
      </section>

      <section className="relative z-30 min-h-[40svh] md:min-h-screen bg-[#120F17] text-white py-10 md:py-20">
        <SkillSection skillsData={newSkillsData} />
      </section>

      <section id="projects" className="relative z-30 min-h-[50svh] md:min-h-[80svh] bg-white text-black pt-24 md:pt-36">
        <div className="w-full flex items-center justify-start px-6 md:px-10 py-12 md:py-16">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="top bottom"
            scrollEnd="bottom 50%"
            stagger={0.03}
             containerClassName="m-0"
             textClassName="text-left text-black uppercase font-extrabold tracking-tight text-[clamp(2.6rem,14vw,6.2rem)] md:text-[clamp(4rem,16vw,14rem)] leading-none whitespace-nowrap"
          >
            Projects
          </ScrollFloat>
        </div>
      </section>

      <section ref={projectsGridSectionRef} className="relative z-30 w-full bg-white text-black pointer-events-auto pt-16 md:pt-20 pb-16 md:pb-24">
        <ProjectAccordion items={projectItems} />
      </section>

      <section ref={winsSectionRef} id="events" className="relative z-30 min-h-[40svh] md:min-h-[100svh] bg-[#120F17] text-white flex items-center">
        <div className="w-full flex items-center justify-start px-6 md:px-10">
          <div className="flex w-full items-center justify-between">
            <ScrollFloat
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="top bottom"
              scrollEnd="bottom 50%"
              stagger={0.03}
              containerClassName="m-0"
              textClassName="text-left text-white uppercase font-extrabold tracking-tight text-[clamp(2.6rem,14vw,6.2rem)] md:text-[clamp(4rem,16vw,14rem)] leading-none whitespace-nowrap"
            >
              Events
            </ScrollFloat>
            
          </div>
        </div>
      </section>

      <section className="relative z-30 min-h-[40svh] bg-[#120F17] text-white pb-24 md:pb-32 w-full">
        <div className="flex flex-col px-6 md:px-10 w-full">
          {milestonesItemsForView.map((item, idx) => (
            <div key={idx} className={`event-item pt-12 pb-4 md:pt-16 md:pb-8 flex items-center justify-between gap-3 md:gap-6 ${idx !== 0 ? 'border-t border-white/10' : ''}`}>
              <h3 className="text-[clamp(2.5rem,10vw,4rem)] md:text-[5rem] font-extrabold uppercase tracking-tight text-gray-300 pointer-events-auto select-none leading-none break-words min-w-0 translate-y-[0.1em]">
                {item.text}
              </h3>
              {item.images && item.images.length > 0 && (
                <div className="hidden md:flex items-center gap-6 shrink-0">
                  {item.images.map((imgSrc, imgIdx) => (
                    <div key={imgIdx} className={`w-14 h-14 sm:w-16 sm:h-16 md:w-32 md:h-32 shrink-0 overflow-hidden rounded-full flex items-center justify-center ${imgIdx !== 0 ? 'bg-white' : ''}`}>
                      <img src={imgSrc} alt={`${item.text} icon ${imgIdx + 1}`} className={`w-full h-full ${imgIdx === 0 ? 'object-contain' : 'object-cover'}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="relative z-40 min-h-[30svh] md:min-h-[85svh] bg-white text-black flex items-center">
        <div className="w-full flex items-center justify-start px-6 md:px-10 py-0">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="top bottom"
            scrollEnd="bottom 50%"
            stagger={0.03}
            containerClassName="m-0"
            textClassName="text-left text-black uppercase font-extrabold tracking-tight text-[clamp(2.6rem,14vw,6.2rem)] md:text-[clamp(4rem,16vw,14rem)] leading-none whitespace-nowrap"
          >
            Reviews
          </ScrollFloat>
        </div>
      </section>

      <TestimonialSection />


      <section id="contact" className="relative z-30 min-h-[100svh] overflow-hidden bg-[#120F17] text-white flex items-center py-16 md:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1400px] px-0 md:px-10 relative">
          
          <div className="bg-[#0B0C10] text-white rounded-none md:rounded-[2rem] shadow-[0_24px_80px_rgba(0,0,0,0.5)] px-4 py-10 md:p-6 lg:p-8 border-y md:border border-white/5 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-4">
              
              {/* Left Side: Info */}
              <div className="p-6 md:p-8 lg:p-10 flex flex-col gap-8 lg:gap-12">
                <div>
                  <div className="inline-block px-5 py-2 rounded-full bg-white text-black text-sm font-semibold mb-6 shadow-sm">
                    Get in touch
                  </div>
                  <h2 className="text-4xl md:text-5xl xl:text-[3.5rem] font-bold tracking-tight leading-[1.1] mb-6">
                    Let's build something<br />together.
                  </h2>
                  <p className="text-lg text-gray-400 leading-relaxed">
                    I'm actively looking for internships and open-source collaborations. Drop a message!
                  </p>
                </div>
                
                <div className="flex flex-col gap-6 text-gray-300">
                  <div className="flex items-center gap-4">
                    <div>
                      <GlobeHemisphereWest size={24} weight="regular" className="text-white" />
                    </div>
                    <div>
                      <p className="text-white text-base">West Bengal, India</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div>
                      <EnvelopeSimple size={24} weight="regular" className="text-white" />
                    </div>
                    <div>
                      <a href={`mailto:${contactEmail}`} className="text-base text-white hover:underline transition-colors">{contactEmail}</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Form (The White Box) */}
              <div className="bg-white text-black p-6 md:p-8 lg:p-10 rounded-[1.5rem] shadow-xl flex flex-col justify-center self-center w-full">
                <h3 className="text-2xl md:text-3xl font-extrabold mb-8">Send a message</h3>
                
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <Input
                      id="contact-name"
                      name="name"
                      placeholder="Username *"
                      required
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-5 focus-visible:ring-1 focus-visible:ring-black focus-visible:border-black transition-all text-black placeholder:text-gray-500 shadow-sm"
                    />
                  </div>
                  
                  <div>
                    <Input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="Phone number *"
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-5 focus-visible:ring-1 focus-visible:ring-black focus-visible:border-black transition-all text-black placeholder:text-gray-500 shadow-sm"
                    />
                  </div>
                  
                  <div>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Email address *"
                      required
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-5 focus-visible:ring-1 focus-visible:ring-black focus-visible:border-black transition-all text-black placeholder:text-gray-500 shadow-sm"
                    />
                  </div>
                  
                  <div>
                    <Textarea
                      id="contact-message"
                      name="message"
                      placeholder="Message *"
                      rows={4}
                      required
                      className="resize-none w-full bg-white border border-gray-200 rounded-lg px-4 py-5 focus-visible:ring-1 focus-visible:ring-black focus-visible:border-black transition-all text-black placeholder:text-gray-500 shadow-sm"
                    />
                  </div>
                  
                  <div className="pt-2 flex flex-col items-start">
                    <Button
                      type="submit"
                      disabled={formStatus.state === 'submitting'}
                      className="w-full sm:w-auto px-8 rounded-lg bg-[#0B0C10] text-white font-medium hover:bg-black transition-colors py-6 text-sm shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {formStatus.state === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
                    </Button>
                    {formStatus.message && (
                      <p className={`mt-3 text-sm font-medium ${formStatus.state === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                        {formStatus.message}
                      </p>
                    )}
                  </div>
                </form>
              </div>
              
            </div>
          </div>
          

        </div>
      </section>
    </>
  );
}

export default App;

