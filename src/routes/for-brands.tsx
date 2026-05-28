import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { CountUp } from "@/components/CountUp";
import { VerifiedBadge } from "@/components/VerifiedBadge";

export const Route = createFileRoute("/for-brands")({
  head: () => ({
    meta: [
      { title: "For Brands — PRISM" },
      { name: "description", content: "Influencer marketing is built on a lie. Buy verified, brand-safe, FTC-compliant proof instead. Plaid for authentic content." },
      { property: "og:title", content: "For Brands — PRISM" },
      { property: "og:description", content: "Five-layer verification, run like anti-cheat. The Red Bull model, democratized." },
      { property: "og:url", content: "/for-brands" },
    ],
    links: [{ rel: "canonical", href: "/for-brands" }],
  }),
  component: ForBrands,
});

const CHECKS = [
  { name: "Continuous telemetry", detail: "IMU, heart rate, gaze, gait — recorded throughout the task." },
  { name: "Random liveness", detail: "Unpredictable in-task prompts. No pre-recorded replays." },
  { name: "Environment cross-reference", detail: "Geo, weather, audio fingerprint matched against public sources." },
  { name: "Behavioral baseline", detail: "Compared against the creator's 60-day history. Anomalies escalate." },
  { name: "Integrity Layer (human)", detail: "3% sample audited by trained reviewers. Adversarial red team." },
];

function ForBrands() {
  return (
    <div className="theme-ice">
      <section className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div
          className="absolute -top-32 left-0 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, oklch(0.78 0.13 220 / 0.25), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-6">05 · For Brands</p>
            <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] tracking-tight">
              Influencer marketing <br />
              is built on <span className="italic" style={{ color: "var(--ice)" }}>a lie.</span>
            </h1>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl">
              Creators don't use the products. Engagement is faked. Discovery is paid. The whole stack is theater. Buy verified proof instead.
            </p>
            <div className="mt-12 flex gap-4 flex-wrap">
              <Link to="/manifesto"><MagneticButton>Commission verified proof</MagneticButton></Link>
              <a href="#verification"><MagneticButton variant="ghost">See the verification</MagneticButton></a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RED BULL THESIS */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-6">The Red Bull thesis</p>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
              Red Bull spent <span className="italic">billions</span> to prove authenticity sells.
            </h2>
            <p className="mt-8 font-display text-2xl md:text-4xl leading-snug text-muted-foreground max-w-3xl">
              PRISM turns that strategy into <span className="text-foreground italic">infrastructure</span> — democratized, verified, open to any brand.
            </p>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { stat: "0%", label: "Faked engagement allowed" },
                { stat: "100%", label: "FTC-compliant by default" },
                { stat: "25%", label: "Platform take rate" },
              ].map((s, i) => (
                <div key={i} className="border-l-2 border-[var(--prism)] pl-6">
                  <div className="font-display text-6xl">{s.stat}</div>
                  <p className="mt-2 text-sm uppercase tracking-[0.15em] text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* VERIFICATION DEMO */}
      <section id="verification" className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">The verification moat</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Run like anti-cheat <br />
              <span className="italic">at Valve or Riot.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              ~85% automated · ~12% AI-assisted · ~3% human-audited. Every piece of proof passes five layers before the badge is granted.
            </p>
          </Reveal>

          <VerificationDemo />
        </div>
      </section>

      {/* LABOR MARKET */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">The leaderboard is a labor market</p>
              <h2 className="font-display text-4xl md:text-6xl tracking-tight">
                Brand quality <br />
                <span className="italic">scales with rank.</span>
              </h2>
              <p className="mt-8 text-muted-foreground text-lg max-w-md">
                D-rank operators get local commissions. S-rank earns national campaigns. The ranking system pre-filters audience and quality for you.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="space-y-4">
                {[
                  ["✓", "Verified ✓ on every deliverable"],
                  ["✓", "FTC-compliant disclosure built in"],
                  ["✓", "Gambling & crypto categories banned by policy"],
                  ["✓", "Continuous post-publish integrity monitoring"],
                  ["✓", "Brand-safety scoring per creator, per task"],
                ].map(([icon, t]) => (
                  <li key={t} className="flex gap-4 p-5 rounded-xl bg-surface border border-border">
                    <span className="text-[var(--prism)] text-lg">{icon}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PLAID LINE */}
      <section className="relative py-32 px-6 lg:px-10 text-center overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, oklch(0.78 0.13 220 / 0.18), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-5xl">
          <Reveal>
            <VerifiedBadge size={72} className="mb-10" />
            <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight">
              Plaid for <br />
              <span className="italic" style={{ color: "var(--ice)" }}>authentic content.</span>
            </h2>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              The trust layer the creator economy never had. Commission proof. Pay for outcomes. Stop subsidizing theater.
            </p>
            <div className="mt-12">
              <Link to="/manifesto"><MagneticButton>Commission verified proof</MagneticButton></Link>
            </div>
            <div className="mt-16 grid grid-cols-3 gap-8">
              {[
                { n: 85, suffix: "%", l: "auto-verified" },
                { n: 12, suffix: "%", l: "AI-assisted" },
                { n: 3, suffix: "%", l: "human-audited" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-display text-4xl md:text-5xl text-prism-gradient">
                    <CountUp to={s.n} suffix={s.suffix} />
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function VerificationDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });
  const [step, setStep] = useState(-1);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (!inView) return;
    setStep(-1);
    setComplete(false);
    const timers: ReturnType<typeof setTimeout>[] = [];
    CHECKS.forEach((_, i) => {
      timers.push(setTimeout(() => setStep(i), 600 + i * 900));
    });
    timers.push(setTimeout(() => setComplete(true), 600 + CHECKS.length * 900 + 400));
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8">
      <div className="p-8 md:p-10 rounded-2xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Live verification trace</p>
          <span className="font-mono text-xs text-[var(--prism)] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--prism)] animate-pulse" />
            running
          </span>
        </div>
        <ol className="space-y-3">
          {CHECKS.map((c, i) => {
            const status = i < step ? "done" : i === step ? "active" : "pending";
            return (
              <li
                key={c.name}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-500 ${
                  status === "done"
                    ? "border-[var(--prism)]/40 bg-surface-elevated"
                    : status === "active"
                    ? "border-[var(--prism)] bg-surface-elevated"
                    : "border-border"
                }`}
              >
                <div className="w-8 h-8 shrink-0 rounded-full border border-border flex items-center justify-center font-mono text-xs">
                  {status === "done" ? (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-[var(--prism)]">✓</motion.span>
                  ) : status === "active" ? (
                    <motion.span
                      className="w-3 h-3 rounded-full bg-[var(--prism)]"
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  ) : (
                    <span className="text-muted-foreground">{i + 1}</span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-medium">{c.name}</p>
                    <span className={`font-mono text-xs ${status === "pending" ? "text-muted-foreground" : "text-[var(--prism)]"}`}>
                      {status === "done" ? "PASS" : status === "active" ? "•••" : "—"}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{c.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex flex-col items-center justify-center p-8 md:p-10 rounded-2xl bg-surface border border-border min-h-[400px]">
        {complete ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <VerifiedBadge key="stamp" size={140} stamp />
            <p className="mt-8 font-display text-3xl">PRISM Verified</p>
            <p className="mt-2 text-sm text-muted-foreground font-mono">trace · {Math.floor(Math.random() * 9000 + 1000)}-XK · 2.4s</p>
            <p className="mt-6 text-xs text-muted-foreground max-w-xs">
              All five layers passed. Content is brand-safe, FTC-compliant, and signed cryptographically.
            </p>
          </motion.div>
        ) : (
          <div className="text-center text-muted-foreground">
            <div className="w-20 h-20 mx-auto rounded-full border border-border flex items-center justify-center">
              <motion.div
                className="w-12 h-12 rounded-full border-2 border-[var(--prism)] border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em]">Awaiting verdict</p>
          </div>
        )}
      </div>
    </div>
  );
}
