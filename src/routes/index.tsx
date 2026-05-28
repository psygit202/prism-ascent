import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { RankBadge } from "@/components/RankBadge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PRISM — Become unrecognizable. Get paid for the proof." },
      { name: "description", content: "Real-life self-improvement, captured POV, verified, and rewarded. The Pokémon GO of becoming a better human." },
      { property: "og:title", content: "PRISM — Become unrecognizable." },
      { property: "og:description", content: "The real world is the arena. Do the work. Earn your rank." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.22 285 / 0.25), transparent 60%)" }}
        />
        <motion.div
          className="absolute inset-x-0 top-1/2 h-px"
          style={{ background: "var(--gradient-prism)", opacity: 0.6 }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.div style={{ y, opacity }} className="relative mx-auto max-w-[1400px] px-6 lg:px-10 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--prism)] mr-2 align-middle animate-pulse" />
            A new category · Now forming
          </motion.p>

          <h1 className="font-display tracking-tight leading-[0.92]">
            <motion.span
              className="block text-[clamp(3rem,9vw,9rem)]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Become unrecognizable.
            </motion.span>
            <motion.span
              className="block text-[clamp(3rem,9vw,9rem)] text-prism-gradient italic"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              Get paid for the proof.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            The real world is now the arena. Capture it POV. Verify it. Rank up. The most authentic content on earth — funded by brands who need it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-12 flex items-center gap-4"
          >
            <Link to="/ranks"><MagneticButton variant="primary">Claim your rank</MagneticButton></Link>
            <Link to="/manifesto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Read the manifesto →
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground"
        >
          <span>Scroll</span>
          <motion.span
            className="w-px h-10 bg-gradient-to-b from-[var(--prism)] to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* THREE PILLARS */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-20 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Three forces, one engine</p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
              A game. A moat. <br />
              <span className="italic text-prism-gradient">A market.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { to: "/how-it-works", num: "01", tag: "The Game", title: "Real life is the game board.", body: "Pokémon GO for becoming a better human. Tasks, classes, boss levels. Captured POV through smart glasses.", cta: "Enter the loop" },
              { to: "/for-brands", num: "02", tag: "The Moat", title: "Verified or it didn't happen.", body: "Five-layer verification stack run like anti-cheat at Valve. 85% auto, 12% AI, 3% human. Plaid for authentic content.", cta: "See the verification" },
              { to: "/for-brands", num: "03", tag: "The Market", title: "Authenticity is the product.", body: "Red Bull proved real feats outsell ads. PRISM makes it infrastructure — democratized, FTC-compliant, brand-safe by design.", cta: "Commission proof" },
            ].map((p, i) => (
              <Reveal key={p.num} delay={i * 0.1}>
                <Link to={p.to} className="group block h-full">
                  <div className="relative h-full p-8 rounded-2xl bg-surface border border-border hover:border-[var(--prism)] transition-all duration-500 overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{ background: "radial-gradient(circle at 50% 0%, oklch(0.72 0.22 285 / 0.15), transparent 70%)" }}
                    />
                    <div className="relative">
                      <div className="flex items-baseline justify-between mb-12">
                        <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground">{p.num}</span>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--prism)]">{p.tag}</span>
                      </div>
                      <h3 className="font-display text-3xl md:text-4xl tracking-tight leading-tight mb-4">{p.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-8">{p.body}</p>
                      <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:text-[var(--prism)] transition-colors">
                        {p.cta}
                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CULTURAL PROOF — MARQUEE */}
      <section className="relative py-32 overflow-hidden">
        <div className="px-6 lg:px-10 mx-auto max-w-[1400px] mb-16">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">The culture already moved</p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight max-w-4xl">
              Gen Z is locked in. <br />
              <span className="italic">We built them the arena.</span>
            </h2>
          </Reveal>
        </div>

        <Marquee />

        <div className="px-6 lg:px-10 mx-auto max-w-[1400px] mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { n: 250, suffix: "M+", l: "#WinterArc views" },
            { n: 1.8, decimals: 1, suffix: "B", l: "Self-improvement hashtag plays" },
            { n: 73, suffix: "%", l: "Gen Z chasing personal change" },
            { n: 4.2, decimals: 1, suffix: "M", l: "POV glasses already shipped" },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="border-t border-border pt-6">
                <div className="font-display text-5xl md:text-6xl tracking-tight">
                  <CountUp to={s.n} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{s.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* RANK TEASE */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">The ladder</p>
              <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
                F to S. <br />
                <span className="italic text-prism-gradient">Earn the right to be sponsored.</span>
              </h2>
              <p className="mt-8 text-lg text-muted-foreground max-w-md">
                You don't start with money. You start with proof. Money enters late — that's the point.
              </p>
              <div className="mt-10">
                <Link to="/ranks"><MagneticButton variant="ghost">See the ranks</MagneticButton></Link>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex flex-wrap justify-center gap-6 p-10 rounded-2xl bg-surface border border-border">
                {(["F", "D", "C", "B", "A", "S"] as const).map((r, i) => (
                  <motion.div
                    key={r}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                  >
                    <RankBadge rank={r} size={72} />
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-40 px-6 lg:px-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, oklch(0.72 0.22 285 / 0.18), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <VerifiedBadge size={64} className="mb-10" />
            <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight">
              You're already doing the work. <br />
              <span className="italic text-prism-gradient">Now do it on record.</span>
            </h2>
            <div className="mt-12">
              <Link to="/ranks"><MagneticButton variant="primary">Claim your rank</MagneticButton></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Marquee() {
  const items = [
    "WINTER ARC", "75 HARD", "THE GREAT LOCK IN", "MONK MODE", "5AM CLUB",
    "NO ZERO DAYS", "BUILDERS SZN", "RAW DOGGING THE FLIGHT", "POV: I WIN",
    "DELETE THE APPS", "GO TOUCH GRASS", "PROOF > PROMISE",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((t, i) => (
          <span key={i} className="font-display text-5xl md:text-7xl tracking-tight px-8 text-muted-foreground hover:text-[var(--prism)] transition-colors">
            {t}
            <span className="inline-block mx-8 w-2 h-2 rounded-full bg-[var(--prism)] align-middle" />
          </span>
        ))}
      </div>
    </div>
  );
}
