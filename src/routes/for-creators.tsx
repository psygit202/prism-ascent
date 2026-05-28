import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { CountUp } from "@/components/CountUp";

export const Route = createFileRoute("/for-creators")({
  head: () => ({
    meta: [
      { title: "For Creators — PRISM" },
      { name: "description", content: "You're already doing the work for free. Now do it with structure — and get paid. Destiny, adrenaline, belonging." },
      { property: "og:title", content: "For Creators — PRISM" },
      { property: "og:description", content: "Streaks. Bosses. The path from F to a career. Built for the ones already grinding." },
      { property: "og:url", content: "/for-creators" },
    ],
    links: [{ rel: "canonical", href: "/for-creators" }],
  }),
  component: ForCreators,
});

const PILLARS = [
  { tag: "Destiny", title: "Become who you said you'd be.", body: "A class. A rank. A streak. Identity that compounds." },
  { tag: "Adrenaline", title: "Every task is a fight you can win.", body: "Boss levels, time bounties, public stakes. Show up or get exposed." },
  { tag: "Belonging", title: "A locker room of operators.", body: "Find your class. Trade scars. Climb together." },
];

const TIERS = [
  {
    name: "Free", price: "$0", tagline: "Show up. Start the loop.",
    features: ["All F–C ranks", "Daily task feed", "Public profile", "Verified ✓ on posts"],
    cta: "Start free", featured: false,
  },
  {
    name: "Pro", price: "$12", tagline: "Custom bosses. Priority queue.",
    features: ["Everything in Free", "Custom boss creation", "Priority verification (24h)", "Audience + streak analytics", "Class switching"],
    cta: "Go Pro", featured: true,
  },
  {
    name: "Apex", price: "$30", tagline: "Eligibility for the leaderboard.",
    features: ["Everything in Pro", "B-rank+ eligibility", "Verification SLA (1h)", "Sponsor priority routing", "Apex council access"],
    cta: "Become Apex", featured: false,
  },
];

function ForCreators() {
  return (
    <div className="theme-ember">
      <section className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div
          className="absolute -top-32 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.21 35 / 0.30), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-6">04 · For Creators</p>
            <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] tracking-tight">
              You're already <br />
              doing the work <br />
              <span className="italic text-ember-gradient">for free.</span>
            </h1>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Now do it with structure. Get the receipts. Get paid. Build a name no one can fake.
            </p>
            <div className="mt-12 flex gap-4 flex-wrap">
              <Link to="/ranks"><MagneticButton>Start your arc</MagneticButton></Link>
              <Link to="/how-it-works"><MagneticButton variant="ghost">See the loop</MagneticButton></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PILLARS */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Built for what you actually want</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Three needs. <span className="italic">One arena.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((p, i) => (
              <Reveal key={p.tag} delay={i * 0.1}>
                <div className="group p-8 rounded-2xl bg-surface border border-border hover:border-[var(--prism)] transition-all duration-500 h-full">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--prism)] mb-10">{p.tag}</p>
                  <h3 className="font-display text-3xl md:text-4xl tracking-tight leading-tight mb-4">{p.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STREAK */}
      <section className="relative py-32 px-6 lg:px-10 overflow-hidden">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Streaks compound</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Don't break the chain. <br />
              <span className="italic text-ember-gradient">The chain pays you.</span>
            </h2>
            <p className="mt-8 text-lg text-muted-foreground max-w-md">
              Every consecutive day multiplies your payout ceiling and your discoverability. Miss one — start at zero. The pressure is the feature.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative p-10 rounded-2xl bg-surface border border-border">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Current streak</span>
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-8xl text-ember-gradient">
                  <CountUp to={127} />
                </span>
                <span className="font-display text-3xl text-muted-foreground">days</span>
              </div>
              <div className="mt-10 grid grid-cols-7 gap-2">
                {Array.from({ length: 28 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.02, duration: 0.4 }}
                    className="aspect-square rounded"
                    style={{
                      background: i < 26 ? "var(--prism)" : "var(--muted)",
                      boxShadow: i < 26 ? "0 0 12px oklch(0.72 0.21 35 / 0.4)" : "none",
                    }}
                  />
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-border flex justify-between text-sm">
                <span className="text-muted-foreground">Payout multiplier</span>
                <span className="font-mono text-[var(--prism)]">×3.2</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRICING */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Power-ups</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Three tiers. <span className="italic">Stack the deck.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TIERS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <div
                  className={`relative h-full p-8 rounded-2xl border transition-all duration-500 ${
                    t.featured
                      ? "border-[var(--prism)] bg-surface glow-prism"
                      : "border-border bg-surface hover:border-foreground/30"
                  }`}
                >
                  {t.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs uppercase tracking-[0.2em] text-background"
                      style={{ background: "var(--gradient-ember)" }}>
                      Most picked
                    </div>
                  )}
                  <h3 className="font-display text-3xl tracking-tight mb-1">{t.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{t.tagline}</p>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="font-display text-6xl">{t.price}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <ul className="space-y-3 mb-10">
                    {t.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm">
                        <span className="text-[var(--prism)] mt-0.5">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-full font-medium transition-all ${
                    t.featured
                      ? "bg-foreground text-background hover:bg-[var(--prism)]"
                      : "border border-border hover:border-[var(--prism)] hover:text-[var(--prism)]"
                  }`}>
                    {t.cta}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-10 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl mx-auto">
            The arc starts <span className="italic text-ember-gradient">now.</span>
          </h2>
          <div className="mt-10">
            <Link to="/ranks"><MagneticButton>Start your arc</MagneticButton></Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
