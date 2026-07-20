import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Increment loading percentage smoothly
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setShow(false);
            setTimeout(onComplete, 800); // Wait for slide-up animation
          }, 600);
          return 100;
        }
        // Random incremental steps for high-fidelity look
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  const words = ["MILANO RED", "#A90E02", "•", "LEMON CHIFFON", "#FFFBD4", "•", "COMBO 04"];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="preloader-overlay"
          className="fixed inset-0 z-[100] flex flex-col justify-between p-8 md:p-16 bg-[#120100] text-brand-cream overflow-hidden"
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Header */}
          <div className="flex justify-between items-start font-mono text-xs opacity-60">
            <div>NILESH CHOUDHARY</div>
            <div>CREATIVE PORTFOLIO 2026</div>
          </div>

          {/* Center Title / Dynamic words */}
          <div className="flex flex-col items-center justify-center my-auto space-y-4">
            <div className="overflow-hidden flex flex-wrap justify-center max-w-2xl gap-x-3 gap-y-1">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.1 + i * 0.08,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className={`font-display text-lg md:text-2xl tracking-widest uppercase font-bold ${
                    word === "MILANO RED" || word === "#A90E02" ? "text-brand-red" : ""
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </div>

            {/* Visual Color Split Demonstration */}
            <div className="w-full max-w-sm h-1 bg-brand-cream/10 rounded-full overflow-hidden mt-6 relative">
              <motion.div
                className="absolute left-0 top-0 h-full bg-brand-red"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Footer with Counter */}
          <div className="flex justify-between items-end">
            <div className="flex flex-col">
              <span className="font-display font-medium text-2xl tracking-wider text-brand-red">COMBO 04</span>
              <span className="font-mono text-xs text-brand-cream/40">DESIGN SYSTEM LOADED</span>
            </div>
            
            <div className="font-display font-bold text-7xl md:text-9xl leading-none flex items-baseline">
              <motion.span>{progress}</motion.span>
              <span className="text-xl md:text-2xl font-mono text-brand-red ml-2">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
