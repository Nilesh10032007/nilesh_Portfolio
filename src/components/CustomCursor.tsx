import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [hovered, setHovered] = useState<boolean>(false);
  const [hoverText, setHoverText] = useState<string>("");
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Set up springs for laggy smooth follower effect
  const springConfig = { damping: 30, stiffness: 350, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY, isVisible]);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverable = target.closest("a, button, [role='button'], .hover-magnetic");
      if (hoverable) {
        setHovered(true);
        const text = hoverable.getAttribute("data-cursor-text");
        if (text) {
          setHoverText(text);
        } else {
          setHoverText("");
        }
      } else {
        setHovered(false);
        setHoverText("");
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Cursor (Follower) */}
      <motion.div
        id="custom-cursor-follower"
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-red pointer-events-none z-50 mix-blend-difference flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovered ? 2.5 : 1,
          backgroundColor: hovered ? "rgba(169, 14, 2, 0.15)" : "rgba(169, 14, 2, 0)",
          borderColor: hovered ? "#FFFBD4" : "#A90E02",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {hovered && hoverText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[6px] font-mono font-bold tracking-widest text-brand-cream uppercase"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-brand-red pointer-events-none z-50"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovered ? 0.3 : 1,
          backgroundColor: hovered ? "#FFFBD4" : "#A90E02",
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
