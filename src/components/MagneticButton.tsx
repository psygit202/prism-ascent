import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: "primary" | "ghost";
}

export function MagneticButton({ children, onClick, href, className = "", variant = "primary" }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 150, damping: 15, mass: 0.3 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * 0.25);
    y.set((e.clientY - cy) * 0.25);
  };
  const reset = () => { x.set(0); y.set(0); };

  const base = "relative inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-medium tracking-tight text-base transition-colors duration-300";
  const styles =
    variant === "primary"
      ? "bg-foreground text-background hover:bg-[var(--prism)] hover:text-primary-foreground"
      : "border border-border text-foreground hover:border-[var(--prism)] hover:text-[var(--prism)]";

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`${base} ${styles} ${className}`}
    >
      <span className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-500 glow-prism pointer-events-none" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.div>
  );

  if (href) {
    return <a href={href} onClick={onClick} className="inline-block">{inner}</a>;
  }
  return <button onClick={onClick} className="inline-block">{inner}</button>;
}
