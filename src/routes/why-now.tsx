import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { CountUp } from "@/components/CountUp";

export const Route = createFileRoute("/why-now")({
  head: () => ({
    meta: [
      { title: "Why Now — PRISM" },
      { name: "description", content: "Smart glasses opened. Gen Z is locked in. The verified brand-safe network needs to exist before the hardware mainstreams." },
      { property: "og:title", content: "Why Now — PRISM" },
      { property: "og:description", content: "Meta Ray-Ban API. Samsung Galaxy Glasses. The killer app for glasses is becoming a better human." },
      { property: "og:url", content: "/why-now" },
    ],
    links: [{ rel: "canonical", href: "/why-now" }],
  }),
  component: WhyNow,
});

const TIMELINE = [
  { when: "Now", who: "Meta", what: "Ray-Ban Display API opened to developers", status: "live" },
  { when: "Q3 2026", who: "Samsung", what: "Galaxy Glasses on Android XR", status: "near" },
  { when: "2027", who: "Google", what: "Native Android XR glasses hardware", status: "horizon" },
  { when: "2027+", who: "Apple", what: "AR-first wearable rumored", status: "horizon" },
];

const COMPS = [
  { name: "Duolingo", v: 40, suffix: "B", note: "Habit + gamification for a single skill" },
  { name: "Whoop", v: 3.6, decimals: 1, suffix: "B", note: "Biometric proof, subscription model" },
  { name: "Strava", v: 1.5, decimals: 1, suffix: "B", note: "Social layer for one vertical" },
];

function WhyNow() {
  return (
    <>
      <section className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-6">06 · Why Now</p>
            <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] tracking-tight">
              The killer app <br />
              for smart glasses is <br />
              <span className="italic text-prism-gradient">becoming a better human.</span>
            </h1>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Hardware just became programmable. Culture is already running the workout. There's a 24-month window to be the verified network when the glasses mainstream.
            </p>
          </Reveal>
        </div>
      </section>

      {/* HARDWARE TIMELINE */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">The hardware moment</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Glasses are already <br />
              <span className="italic">in your pocket.</span>
            </h2>
          </Reveal>

          <div className="relative">
            <motion.div
              className="absolute left-4 right-4 top-6 h-px hidden md:block"
              style={{ background: "var(--gradient-prism)", originX: 0 }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.who} delay={i * 0.1}>
                  <div className="relative">
                    <motion.div
                      className="relative w-3 h-3 rounded-full mb-6 ml-1.5"
                      style={{
                        background: t.status === "live" ? "var(--prism)" : t.status === "near" ? "var(--prism-glow)" : "var(--muted)",
                        boxShadow: t.status === "live" ? "0 0 20px oklch(0.72 0.22 285 / 0.8)" : "none",
                      }}
                      animate={t.status === "live" ? { scale: [1, 1.4, 1] } : undefined}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--prism)] mb-2">{t.when}</p>
                    <h3 className="font-display text-3xl mb-2">{t.who}</h3>
                    <p className="text-sm text-muted-foreground">{t.what}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FUSION */}
      <section className="relative py-32 px-6 lg:px-10 overflow-hidden">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-20">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">The fusion</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl">
              Three streams. <br />
              <span className="italic">One engine.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              { tag: "Stream 01", title: "Proven POV content", body: "Billions of views already prove first-person captures dominate attention." },
              { tag: "Stream 02", title: "Programmable glasses", body: "APIs opened. Developers can trigger captures, overlays, and verification cues." },
              { tag: "Stream 03", title: "Gen Z self-improvement", body: "Winter Arc, 75 Hard, the Great Lock In. The audience is already grinding for free." },
            ].map((s, i) => (
              <Reveal key={s.tag} delay={i * 0.1}>
                <div className="relative p-8 rounded-2xl bg-surface border border-border h-full overflow-hidden">
                  <div
                    className="absolute -bottom-20 -right-20 w-48 h-48 rounded-full"
                    style={{ background: "radial-gradient(circle, oklch(0.72 0.22 285 / 0.15), transparent 70%)" }}
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--prism)] mb-8 relative">{s.tag}</p>
                  <h3 className="font-display text-3xl tracking-tight mb-3 relative">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed relative">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-16 text-center">
              <p className="font-display text-3xl md:text-5xl leading-snug max-w-4xl mx-auto">
                When glasses mainstream, the verified, brand-safe network <br />
                <span className="italic text-prism-gradient">will already exist.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMPARABLES */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Market comparables</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Single-vertical, single-skill. <br />
              <span className="italic">PRISM is the whole self.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPS.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.1}>
                <div className="p-8 rounded-2xl bg-surface border border-border">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">{c.name}</p>
                  <div className="font-display text-6xl md:text-7xl text-prism-gradient">
                    $<CountUp to={c.v} decimals={c.decimals ?? 0} suffix={c.suffix} />
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">{c.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-10 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl mx-auto">
            The window is open. <span className="italic text-prism-gradient">It won't stay open.</span>
          </h2>
          <div className="mt-10">
            <Link to="/manifesto"><MagneticButton>Read the manifesto</MagneticButton></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
