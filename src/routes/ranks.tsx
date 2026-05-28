import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { RankBadge, type Rank } from "@/components/RankBadge";
import { MagneticButton } from "@/components/MagneticButton";
import { CountUp } from "@/components/CountUp";

export const Route = createFileRoute("/ranks")({
  head: () => ({
    meta: [
      { title: "Ranks — PRISM" },
      { name: "description", content: "F to S. Earn the right to be sponsored. The ladder that turns proven effort into a career." },
      { property: "og:title", content: "The Rank Ladder — PRISM" },
      { property: "og:description", content: "F is pure self-improvement. S is a career. Money enters late — that's the point." },
      { property: "og:url", content: "/ranks" },
    ],
    links: [{ rel: "canonical", href: "/ranks" }],
  }),
  component: Ranks,
});

interface RankRow {
  rank: Rank;
  name: string;
  meaning: string;
  unlocks: string[];
  payout: string;
  payoutValue: number; // for bar chart, 0–1
}

const RANKS: RankRow[] = [
  {
    rank: "F",
    name: "Initiate",
    meaning: "Pure self-improvement. No money. No brands. Just showing up.",
    unlocks: ["Daily task feed", "Public profile", "Streak counter"],
    payout: "$0",
    payoutValue: 0.0,
  },
  {
    rank: "D",
    name: "Operator",
    meaning: "Verified consistency. The first small bounties unlock.",
    unlocks: ["Micro-bounties", "Class selection", "Verified ✓ on posts"],
    payout: "$50 – $200 / task",
    payoutValue: 0.08,
  },
  {
    rank: "C",
    name: "Specialist",
    meaning: "A track record. Brand commissions begin — local, niche, real.",
    unlocks: ["Brand commissions", "Boss-level eligibility", "Audience analytics"],
    payout: "$200 – $1K / task",
    payoutValue: 0.18,
  },
  {
    rank: "B",
    name: "Contender",
    meaning: "Discoverable on the leaderboard. Mid-market brands buy your proof.",
    unlocks: ["Leaderboard surfacing", "Apex eligibility", "Regional campaigns"],
    payout: "$1K – $5K / task",
    payoutValue: 0.4,
  },
  {
    rank: "A",
    name: "Operator+",
    meaning: "A respected name. Premium brands. Co-designed campaigns.",
    unlocks: ["Custom bosses", "Brand co-creation", "Multi-campaign deals"],
    payout: "$5K – $20K / task",
    payoutValue: 0.7,
  },
  {
    rank: "S",
    name: "Apex",
    meaning: "A career. National campaigns. The proof is the brand.",
    unlocks: ["National campaigns", "Equity-style deals", "Apex council"],
    payout: "$20K+ / task",
    payoutValue: 1,
  },
];

function Ranks() {
  const [open, setOpen] = useState<Rank | null>("D");
  const reduce = useReducedMotion();

  return (
    <>
      <section className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div
          className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.22 285 / 0.25), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-6">03 · The Ladder</p>
            <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] tracking-tight">
              Earn the right <br />
              <span className="italic text-prism-gradient">to be sponsored.</span>
            </h1>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl">
              F is pure self-improvement, no money. S is a career, national campaigns. Money enters late — that's the entire point.
            </p>
          </Reveal>
        </div>
      </section>

      {/* THE LADDER */}
      <section className="relative py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <div className="space-y-4">
            {RANKS.map((r, i) => {
              const isOpen = open === r.rank;
              return (
                <motion.div
                  key={r.rank}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : r.rank)}
                    className="w-full text-left group"
                  >
                    <div
                      className={`relative rounded-2xl border transition-all duration-500 overflow-hidden ${
                        isOpen ? "border-[var(--prism)]" : "border-border hover:border-foreground/30"
                      }`}
                      style={{
                        background: isOpen
                          ? "color-mix(in oklch, var(--prism) 6%, var(--surface))"
                          : "var(--surface)",
                      }}
                    >
                      {/* Tier fill bar */}
                      <motion.div
                        className="absolute left-0 top-0 bottom-0 pointer-events-none"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.payoutValue * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: i * 0.08 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          background: r.rank === "S"
                            ? "linear-gradient(90deg, transparent, oklch(0.72 0.22 285 / 0.18))"
                            : `linear-gradient(90deg, transparent, color-mix(in oklch, var(--rank-${r.rank.toLowerCase()}) 14%, transparent))`,
                        }}
                      />

                      <div className="relative flex items-center gap-6 p-6 md:p-8">
                        <RankBadge rank={r.rank} size={80} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-4 flex-wrap">
                            <h3 className="font-display text-3xl md:text-4xl tracking-tight">{r.name}</h3>
                            <span className="text-sm text-muted-foreground font-mono">Rank {r.rank}</span>
                          </div>
                          <p className="mt-2 text-sm md:text-base text-muted-foreground line-clamp-1">{r.meaning}</p>
                        </div>
                        <div className="hidden md:block text-right shrink-0">
                          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Payout</p>
                          <p className="font-display text-xl md:text-2xl text-prism-gradient">{r.payout}</p>
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-2xl text-muted-foreground group-hover:text-foreground transition-colors"
                        >
                          +
                        </motion.span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 md:px-8 pb-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border pt-8">
                              <div>
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">What it means</p>
                                <p className="leading-relaxed">{r.meaning}</p>
                              </div>
                              <div>
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Unlocks</p>
                                <ul className="space-y-2">
                                  {r.unlocks.map((u) => (
                                    <li key={u} className="flex gap-2 items-start text-sm">
                                      <span className="text-[var(--prism)] mt-1">▸</span>{u}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="md:hidden">
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Payout</p>
                                <p className="font-display text-2xl text-prism-gradient">{r.payout}</p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PAYOUT CHART */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <Reveal className="mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Payout ladder</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl">
              Money enters late. <br />
              <span className="italic">That's the point.</span>
            </h2>
          </Reveal>

          <div className="space-y-6">
            {RANKS.map((r, i) => (
              <Reveal key={r.rank} delay={i * 0.05}>
                <div className="flex items-center gap-4">
                  <div className="w-14 text-center font-display text-2xl">{r.rank}</div>
                  <div className="flex-1 h-12 rounded-md bg-surface border border-border overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.max(2, r.payoutValue * 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full flex items-center justify-end pr-4"
                      style={{
                        background: r.rank === "S"
                          ? "var(--gradient-prism)"
                          : `color-mix(in oklch, var(--rank-${r.rank.toLowerCase()}) 80%, transparent)`,
                      }}
                    >
                      <span className={`text-xs font-mono whitespace-nowrap ${r.rank === "S" || r.rank === "A" || r.rank === "B" ? "text-background font-semibold" : "text-foreground"}`}>
                        {r.payout}
                      </span>
                    </motion.div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { n: 6, suffix: "", l: "rank tiers" },
                { n: 25, suffix: "%", l: "platform take rate" },
                { n: 20000, prefix: "$", suffix: "+", l: "top-tier task payout" },
              ].map((s, i) => (
                <div key={i} className="p-8 rounded-2xl bg-surface border border-border">
                  <div className="font-display text-5xl text-prism-gradient">
                    <CountUp to={s.n} prefix={s.prefix} suffix={s.suffix} />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground uppercase tracking-[0.15em]">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-10 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl mx-auto">
            Start at F. <span className="italic text-prism-gradient">End somewhere new.</span>
          </h2>
          <div className="mt-10 flex gap-4 justify-center">
            <Link to="/for-creators"><MagneticButton>Start as a creator</MagneticButton></Link>
            <Link to="/for-brands"><MagneticButton variant="ghost">For brands</MagneticButton></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
