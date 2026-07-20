import { useState } from "react";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="relative w-full min-h-screen bg-brand-cream overflow-hidden">
          {/* Custom interactive cursor */}
          <CustomCursor />

          {/* Fixed Floating Navigation Header */}
          <Navbar />

          {/* Main content sections with alternating colors */}
          <main className="w-full">
            {/* Section 1: Hero (Lemon Chiffon bg, Milano Red accent) */}
            <Hero />

            {/* Section 2: About (Milano Red bg, Lemon Chiffon accent) */}
            <About />

            {/* Section 3: Skills Bento Grid (Lemon Chiffon bg, Milano Red accent) */}
            <Skills />

            {/* Section 4: Work Experience Chronology (Milano Red bg, Lemon Chiffon accent) */}
            <Experience />

            {/* Section 5: Projects Build List (Lemon Chiffon bg, Milano Red accent) */}
            <Projects />

            {/* Section 6: Achievements, Contact, and Footer (Lemon Chiffon bg) */}
            <Contact />
          </main>
        </div>
      )}
    </>
  );
}
