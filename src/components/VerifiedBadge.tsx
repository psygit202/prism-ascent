import { motion } from "framer-motion";

interface Props {
  size?: number;
  animate?: boolean;
  stamp?: boolean;
  className?: string;
}

export function VerifiedBadge({ size = 56, animate = true, stamp = false, className = "" }: Props) {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      initial={stamp ? { scale: 1.6, opacity: 0, rotate: -8 } : false}
      animate={stamp ? { scale: 1, opacity: 1, rotate: 0 } : undefined}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{ background: "var(--gradient-prism)", filter: "blur(14px)", opacity: 0.55 }}
      />
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="relative"
        style={{ filter: animate ? "drop-shadow(0 0 12px oklch(0.72 0.22 285 / 0.6))" : undefined }}
      >
        <defs>
          <linearGradient id="prism-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.22 200)" />
            <stop offset="50%" stopColor="oklch(0.72 0.22 285)" />
            <stop offset="100%" stopColor="oklch(0.72 0.22 340)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M50 4 L88 26 L88 64 Q88 78 50 96 Q12 78 12 64 L12 26 Z"
          fill="oklch(0.09 0.012 270)"
          stroke="url(#prism-grad)"
          strokeWidth="2.5"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M32 52 L44 64 L68 38"
          fill="none"
          stroke="url(#prism-grad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </motion.div>
  );
}
