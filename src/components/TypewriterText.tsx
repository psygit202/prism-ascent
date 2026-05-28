import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface TypewriterTextProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
  cursor?: boolean;
}

export function TypewriterText({
  text,
  className = "",
  delay = 0,
  speed = 0.022,
  cursor = false,
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const chars = Array.from(text);

  return (
    <span ref={ref} className={className}>
      {chars.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: reduce ? 0 : 0.02,
            delay: reduce ? 0 : delay + i * speed,
            ease: "linear",
          }}
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
      {cursor && (
        <motion.span
          aria-hidden
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [1, 0, 1] } : { opacity: 0 }}
          transition={{
            opacity: { delay: delay + chars.length * speed, duration: 1, repeat: Infinity, ease: "linear" },
          }}
          className="inline-block w-[0.06em] h-[0.9em] align-middle bg-[var(--prism)] ml-[0.08em] translate-y-[-0.05em]"
        />
      )}
    </span>
  );
}
