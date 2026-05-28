import { motion } from "framer-motion";

export type Rank = "F" | "D" | "C" | "B" | "A" | "S";

const RANK_TOKEN: Record<Rank, string> = {
  F: "var(--rank-f)",
  D: "var(--rank-d)",
  C: "var(--rank-c)",
  B: "var(--rank-b)",
  A: "var(--rank-a)",
  S: "var(--rank-s)",
};

interface Props {
  rank: Rank;
  size?: number;
  glow?: boolean;
  active?: boolean;
}

export function RankBadge({ rank, size = 72, glow = true, active = true }: Props) {
  const color = RANK_TOKEN[rank];
  const isS = rank === "S";
  return (
    <motion.div
      className="relative inline-flex items-center justify-center font-display"
      style={{ width: size, height: size }}
      animate={active ? { scale: [1, 1.02, 1] } : undefined}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      {glow && active && (
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: isS ? "var(--gradient-prism)" : color,
            filter: `blur(${isS ? 22 : 14}px)`,
            opacity: isS ? 0.8 : 0.45,
          }}
        />
      )}
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: "100%",
          height: "100%",
          background: isS ? "var(--gradient-prism)" : `color-mix(in oklch, ${color} 18%, var(--surface))`,
          border: `1.5px solid ${isS ? "transparent" : `color-mix(in oklch, ${color} 70%, transparent)`}`,
          color: isS ? "oklch(0.09 0.012 270)" : color,
          fontSize: size * 0.5,
          lineHeight: 1,
          filter: active ? "none" : "grayscale(0.7) opacity(0.5)",
        }}
      >
        {rank}
      </div>
    </motion.div>
  );
}
