import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

interface FounderPhotoProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
  /** Seconds for a square to traverse the frame bottom-to-top. */
  riseDuration?: number;
  /** How many squares in the stream. */
  squareCount?: number;
}

/**
 * Founder photo — gamified character treatment + uniform upward square stream.
 *
 * Photo: posterized via SVG filter (cell-shaded look) + duotone color overlay
 *        + subtle CRT scanlines. Reads like a stylized game-character portrait.
 *
 * Squares: each rises uniformly bottom→top via CSS keyframes. All share the
 *          same duration and direction; negative `animation-delay` staggers
 *          them across the cycle so the stream is continuous from frame zero.
 */
export function FounderPhoto({
  src,
  alt,
  size = 360,
  className = "",
  riseDuration = 5.5,
  squareCount = 14,
}: FounderPhotoProps) {
  const reduce = useReducedMotion();

  const squares = useMemo(() => {
    const rng = makeRng(11);
    return Array.from({ length: squareCount }, (_, i) => {
      const w = 28 + Math.floor(rng() * 56); // 28–84px
      const h = 28 + Math.floor(rng() * 56);
      const x = 4 + Math.floor(rng() * (size - w - 8));
      // Even-ish spread of negative delays, plus jitter so the rhythm isn't metronomic
      const stagger = (i / squareCount) * riseDuration;
      const jitter = (rng() - 0.5) * (riseDuration / squareCount);
      return { w, h, x, delay: -(stagger + jitter) };
    });
  }, [size, squareCount, riseDuration]);

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <span className="sr-only">{alt}</span>

      {/* SVG filter — posterized "cell-shaded" look */}
      <svg
        width="0"
        height="0"
        aria-hidden
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <filter id="prism-game" x="0" y="0" width="100%" height="100%">
            {/* Posterize each channel into 5 discrete levels — gives flat color regions */}
            <feComponentTransfer>
              <feFuncR type="discrete" tableValues="0.06 0.22 0.42 0.66 0.92" />
              <feFuncG type="discrete" tableValues="0.06 0.22 0.42 0.66 0.92" />
              <feFuncB type="discrete" tableValues="0.10 0.30 0.52 0.76 1" />
            </feComponentTransfer>
            {/* Boost saturation so the flat regions pop */}
            <feColorMatrix type="saturate" values="1.55" />
          </filter>
        </defs>
      </svg>

      {/* Outer prism glow */}
      <motion.div
        aria-hidden
        className="absolute -inset-4 rounded-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.72 0.22 285 / 0.25), transparent 70%)",
          filter: "blur(22px)",
        }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Frame */}
      <div className="relative w-full h-full rounded-2xl border border-border overflow-hidden bg-surface-elevated/40">
        {/* Photo — gamified treatment */}
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: "url(#prism-game) contrast(1.12) brightness(0.94)",
          }}
        />

        {/* Duotone tint overlay — gives the photo its prism color cast */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.22 285 / 0.35), oklch(0.78 0.13 220 / 0.20))",
            mixBlendMode: "color",
          }}
        />

        {/* Subtle CRT scanlines */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(0,0,0,0.28) 2px, rgba(0,0,0,0.28) 3px)",
          }}
        />

        {/* Rising stream of black squares — uniform speed, staggered start */}
        {squares.map((sq, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute bg-black animate-rise-up"
            style={{
              width: sq.w,
              height: sq.h,
              left: sq.x,
              top: 0,
              animationDuration: `${riseDuration}s`,
              animationDelay: `${sq.delay}s`,
              animationPlayState: reduce ? "paused" : "running",
            }}
          />
        ))}

        {/* Corner brackets */}
        <Bracket position="tl" />
        <Bracket position="tr" />
        <Bracket position="bl" />
        <Bracket position="br" />

        {/* Bottom terminal line — sits above the rising squares */}
        <div className="absolute left-3 right-3 bottom-3 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/90 pointer-events-none">
          <span className="flex items-center gap-1.5">
            <motion.span
              className="w-1 h-1 rounded-full bg-[var(--prism)]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            id · founder.001
          </span>
          <span className="text-[var(--prism)]">verified ✓</span>
        </div>
      </div>

      {/* Corner accent dots */}
      <span aria-hidden className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-[var(--prism)]" />
      <span aria-hidden className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-[var(--prism)]" />
      <span aria-hidden className="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-[var(--prism)]" />
      <span aria-hidden className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-[var(--prism)]" />
    </div>
  );
}

function Bracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const cls = {
    tl: "top-2 left-2 border-l border-t",
    tr: "top-2 right-2 border-r border-t",
    bl: "bottom-2 left-2 border-l border-b",
    br: "bottom-2 right-2 border-r border-b",
  }[position];
  return (
    <span
      aria-hidden
      className={`absolute w-3 h-3 border-[var(--prism)] pointer-events-none z-10 ${cls}`}
    />
  );
}

// Deterministic seeded RNG — SSR & client compute identical positions
function makeRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
