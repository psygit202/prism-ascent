import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — PRISM" },
      { name: "description", content: "The world is the game board. Do → Capture → Verify → Post → Rank up. Tasks, classes, boss levels." },
      { property: "og:title", content: "How It Works — PRISM" },
      { property: "og:description", content: "Pokémon GO for becoming a better human. The loop that turns real effort into proof." },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorks,
});

const LOOP = [
  { n: "01", title: "Do", body: "Pick a task. Show up. The real world is the only thing that counts." },
  { n: "02", title: "Capture", body: "POV through smart glasses or phone. Hands free. Eyes on the work." },
  { n: "03", title: "Verify", body: "Five-layer integrity check. Telemetry, liveness, environment, baseline, human." },
  { n: "04", title: "Post", body: "Verified content goes to your reel. The badge travels with it everywhere." },
  { n: "05", title: "Rank up", body: "F to S. Streaks compound. The ladder lights up. Money enters late." },
];

const CLASSES = ["Athlete", "Explorer"];
const FLAVORS = ["Easy", "Risk", "Weird", "Help", "Courage"] as const;

const TASKS: Record<string, Record<typeof FLAVORS[number], string>> = {
  Athlete: {
    Easy: "Walk 8km · sunrise",
    Risk: "Cold plunge · 3 min",
    Weird: "Pushups in the rain",
    Help: "Carry groceries for a stranger",
    Courage: "Hyrox sim · public park",
  },
  Explorer: {
    Easy: "Sketch a building you pass",
    Risk: "Night ride · unknown route",
    Weird: "Eat with strangers · ask why",
    Help: "Translate for someone lost",
    Courage: "20-min no-map navigation",
  },
};

const BOSSES = [
  { name: "ICE COFFIN", spec: "3 min · 4°C plunge · steady breathing", payoff: "Rank B unlock" },
  { name: "CENTURION", spec: "100 burpees for time · single set · public", payoff: "Streak multiplier ×2" },
  { name: "NORTH STAR", spec: "20 min no-map nav · arrive on coords", payoff: "Explorer S-eligible" },
];

function HowItWorks() {
  return (
    <>
      <section className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-6">02 · How It Works</p>
            <h1 className="font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] tracking-tight">
              The world is <br />
              <span className="italic text-prism-gradient">the game board.</span>
            </h1>
            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl">
              No app to live in. The loop runs in your life. Five steps. Endless replay value.
            </p>
          </Reveal>
        </div>
      </section>

      {/* LOOP */}
      <section className="relative py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-20">
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">The loop</h2>
          </Reveal>

          <div className="relative">
            <motion.div
              className="absolute left-0 right-0 top-12 h-px hidden md:block"
              style={{ background: "var(--gradient-prism)", originX: 0 }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
              {LOOP.map((step, i) => (
                <Reveal key={step.n} delay={i * 0.1}>
                  <div className="relative">
                    <div className="relative w-24 h-24 mx-auto rounded-full bg-surface border border-border flex items-center justify-center mb-6 glow-prism-soft">
                      <span className="font-display text-3xl text-prism-gradient">{step.n}</span>
                    </div>
                    <h3 className="font-display text-2xl text-center mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground text-center leading-relaxed">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TASK MATRIX */}
      <section className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Task taxonomy</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              Classes × Flavors. <br />
              <span className="italic">Infinite combinations.</span>
            </h2>
          </Reveal>

          <div className="rounded-2xl border border-border bg-surface overflow-hidden">
            <div className="grid grid-cols-[120px_repeat(5,1fr)] border-b border-border">
              <div className="p-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">Class</div>
              {FLAVORS.map((f) => (
                <div key={f} className="p-4 text-xs uppercase tracking-[0.2em] text-[var(--prism)] border-l border-border">{f}</div>
              ))}
            </div>
            {CLASSES.map((cls) => (
              <div key={cls} className="grid grid-cols-[120px_repeat(5,1fr)] border-b border-border last:border-0">
                <div className="p-6 font-display text-2xl">{cls}</div>
                {FLAVORS.map((f) => (
                  <div key={f} className="p-6 border-l border-border text-sm leading-snug hover:bg-surface-elevated transition-colors cursor-pointer">
                    {TASKS[cls][f]}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            More classes shipping: Builder, Performer, Steward, Combat, Scholar.
          </p>
        </div>
      </section>

      {/* BOSS LEVELS */}
      <section className="relative py-32 px-6 lg:px-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, oklch(0.72 0.22 285 / 0.15), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-[1400px]">
          <Reveal className="mb-16 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Boss levels</p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              The intensity is <br />
              <span className="italic text-prism-gradient">the content.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BOSSES.map((b, i) => (
              <Reveal key={b.name} delay={i * 0.1}>
                <div className="group relative p-8 rounded-2xl bg-surface border border-border hover:border-[var(--prism)] transition-all duration-500 overflow-hidden h-full">
                  <div
                    className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ background: "radial-gradient(circle, oklch(0.72 0.22 285 / 0.3), transparent 70%)" }}
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8">Boss · 0{i + 1}</p>
                  <h3 className="font-display text-5xl tracking-tight mb-4">{b.name}</h3>
                  <p className="text-muted-foreground text-sm mb-8 leading-relaxed">{b.spec}</p>
                  <div className="pt-6 border-t border-border text-xs uppercase tracking-[0.2em] text-[var(--prism)]">
                    {b.payoff}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-10 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl mx-auto">
            Pick a class. <span className="italic text-prism-gradient">Start the loop.</span>
          </h2>
          <div className="mt-10">
            <Link to="/ranks"><MagneticButton>See the ranks</MagneticButton></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
