import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion, useMotionTemplate } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { RankBadge, type Rank } from "@/components/RankBadge";
import { TypewriterText } from "@/components/TypewriterText";
import { JobCard } from "@/components/JobCard";
import { FounderPhoto } from "@/components/FounderPhoto";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PRISM — Become who you said you’d be. Prove it." },
      { name: "description", content: "PRISM turns real-life self-improvement into a verified game. Do the work in the real world, capture it POV, and let the system prove it." },
      { property: "og:title", content: "PRISM — Become who you said you’d be." },
      { property: "og:description", content: "Real life is the arena. Do the work. Earn your rank." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const PILLARS = [
  {
    tag: "01 · The game",
    title: "Real life is the game board.",
    body: "A daily loop of real-world tasks. Tasks build streaks. Streaks compound into rank. Trials punctuate the climb.",
    visual: "game" as const,
  },
  {
    tag: "02 · The verification",
    title: "Verified, or it didn’t happen.",
    body: "Five-layer integrity check on every piece of proof. POV capture, biometrics, environment, behavioral baseline, human audit.",
    visual: "verify" as const,
  },
  {
    tag: "03 · The market",
    title: "Authenticity is the product.",
    body: "Brands commission verified proof instead of buying influencer ads. The most brand-safe content on earth.",
    visual: "market" as const,
  },
];

const MARQUEE_ITEMS = [
  "WINTER ARC", "75 HARD", "THE GREAT LOCK IN", "MONK MODE", "5AM CLUB",
  "NO ZERO DAYS", "BUILDERS SZN", "RAW DOGGING THE FLIGHT", "POV: I WIN",
  "DELETE THE APPS", "GO TOUCH GRASS", "PROOF > PROMISE",
];

const LOOP = [
  { n: "01", title: "Do", body: "Pick a task. Show up." },
  { n: "02", title: "Capture", body: "POV through glasses or phone." },
  { n: "03", title: "Verify", body: "Five-layer integrity check." },
  { n: "04", title: "Post", body: "The badge travels with it." },
  { n: "05", title: "Rank up", body: "F to S. Streaks compound." },
];

interface RankRow {
  rank: Rank;
  name: string;
  meaning: string;
  tier: string;
}

const RANKS: RankRow[] = [
  { rank: "F", name: "Initiate", meaning: "Pure self-improvement. No money. Just showing up.", tier: "Starter" },
  { rank: "D", name: "Operator", meaning: "Verified consistency. First bounties unlock.", tier: "Bounty tier" },
  { rank: "C", name: "Specialist", meaning: "Track record. Local brand commissions begin.", tier: "Local commission" },
  { rank: "B", name: "Contender", meaning: "Discoverable on the leaderboard. Mid-market brands engage.", tier: "Mid-market" },
  { rank: "A", name: "Operator+", meaning: "Premium brands. Co-designed campaigns.", tier: "Premium" },
  { rank: "S", name: "Apex", meaning: "A career. National campaigns. The proof is the brand.", tier: "National" },
];

function Home() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroProgress, [0, 1], [0, reduce ? 0 : 200]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  // Full-page scroll progress for the top indicator
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* SCROLL PROGRESS BAR */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none"
        style={{ background: "var(--gradient-prism)", scaleX: scrollYProgress }}
      />

      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <motion.div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.22 285 / 0.25), transparent 60%)" }}
          animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative mx-auto max-w-[1400px] px-6 lg:px-10 w-full grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--prism)] mr-2 align-middle animate-pulse" />
              A new category · Now forming
            </motion.p>

            <h1 className="font-display tracking-tight leading-[0.95]">
              <motion.span
                className="block text-[clamp(2.25rem,6vw,5.5rem)]"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                Become who you said you&rsquo;d be.
              </motion.span>
              <motion.span
                className="block text-[clamp(2.25rem,6vw,5.5rem)] text-prism-gradient italic"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                Prove it.
              </motion.span>
            </h1>

            <p className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl min-h-[6em]">
              <TypewriterText
                text="PRISM turns real-life self-improvement into a verified game. Do the work in the real world, capture it POV, and let the system prove it."
                delay={1.0}
                speed={0.018}
              />
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.4 }}
              className="mt-12 flex items-center gap-4 flex-wrap"
            >
              <a href="#how"><MagneticButton variant="primary">See how it works</MagneticButton></a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Get in touch →
              </a>
            </motion.div>
          </div>

          {/* Hero visual: orbital verification diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <OrbitalDiagram />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.8 }}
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

      {/* PRODUCT — sticky text + scrolling pillars */}
      <ProductShowcase />

      {/* CULTURAL MARQUEE — motion divider */}
      <CultureMarquee />

      {/* HOW IT WORKS */}
      <section id="how" className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-20 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">How it works</p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
              Five steps. <br />
              <span className="italic text-prism-gradient">Endless replay value.</span>
            </h2>
          </Reveal>

          <ScrollLoop />

          {/* Video demo grid */}
          <Reveal className="mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
              {[
                { src: "/accept-task.mp4", caption: "Accept a task" },
                { src: "/cold-plunge.mp4", caption: "Do the work" },
                { src: "/submit-verification.mp4", caption: "Submit for verification" },
                { src: "/sponsorship.mp4", caption: "Get sponsored" },
              ].map((v) => (
                <figure key={v.src} className="w-full max-w-[240px]">
                  <div className="relative rounded-2xl border border-border bg-surface overflow-hidden aspect-[9/16] glow-prism-soft">
                    <video
                      src={v.src}
                      className="absolute inset-0 w-full h-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      controls
                    />
                  </div>
                  <figcaption className="mt-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground text-center">
                    {v.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* LADDER */}
      <section id="ladder" className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">The ladder</p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
              F to S. <br />
              <span className="italic text-prism-gradient">Earn the right to be sponsored.</span>
            </h2>
            <p className="mt-8 text-lg text-muted-foreground max-w-2xl">
              You don&rsquo;t start with money. You start with proof. F is pure self-improvement. S is a career. Money enters late — that&rsquo;s the entire point.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {RANKS.map((r, i) => (
              <Reveal key={r.rank} delay={i * 0.06}>
                <div className="relative h-full p-6 rounded-2xl bg-surface border border-border hover:border-[var(--prism)] transition-all duration-500 flex gap-5 items-start">
                  <RankBadge rank={r.rank} size={64} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-display text-2xl tracking-tight">{r.name}</h3>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{r.rank}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{r.meaning}</p>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-prism-gradient">{r.tier}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM & CAREERS */}
      <section id="team" className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-16 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Team & careers</p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
              Built by people <br />
              <span className="italic text-prism-gradient">who do the work.</span>
            </h2>
          </Reveal>

          {/* Founder */}
          <Reveal className="mb-16">
            <div className="relative p-8 md:p-12 rounded-2xl bg-surface border border-border overflow-hidden">
              <div
                className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, oklch(0.72 0.22 285 / 0.20), transparent 60%)" }}
              />
              <ScanLine />
              <div className="relative grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center md:items-start">
                <div className="flex justify-center md:justify-start shrink-0">
                  <FounderPhoto
                    src="/founder.jpg"
                    alt="Niranjan Sawant — Founder"
                    size={320}
                    gridSize={10}
                  />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--prism)] mb-3">Founder</p>
                  <h3 className="font-display text-4xl md:text-5xl tracking-tight leading-tight">Niranjan Sawant</h3>
                  <p className="mt-3 text-muted-foreground">AR / VR / MR developer · AI consultant · Paris</p>
                  <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                    Building at the intersection where smart glasses, verification systems, and the culture of becoming finally line up. Believes proof is more valuable than promise — and that the next great content moat is built, not bought.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Careers */}
          <div id="careers" className="scroll-mt-20">
            <Reveal className="mb-10 flex items-end justify-between gap-6 flex-wrap">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-3">Open roles</p>
                <h3 className="font-display text-3xl md:text-5xl tracking-tight">
                  Founding roles. <span className="italic text-prism-gradient">Move with us.</span>
                </h3>
              </div>
              <p className="text-sm text-muted-foreground max-w-md">
                Two seats at the table. Founding equity. Ship from day one. We move fast, build in public, and answer to the work.
              </p>
            </Reveal>

            <div className="space-y-4">
              <Reveal>
                <JobCard
                  title="Founding XR Developer"
                  type="Full-time · Founding"
                  location="Paris (preferred) · Remote possible"
                  summary="Own the capture pipeline end-to-end. From smart glasses to phone POV, you'll ship the SDK that turns real-world effort into machine-verifiable proof — frame by frame, sensor by sensor."
                  youWill={[
                    "Build the on-device capture & telemetry SDK targeting smart-glasses Display APIs and Android XR",
                    "Own the live verification pipeline: gaze, IMU, gait, environment cross-reference",
                    "Prototype POV experiences and reverse-engineer where the docs stop",
                    "Set the technical direction for hardware partnerships",
                  ]}
                  youAre={[
                    "3+ years shipping production XR / AR / VR code",
                    "Strong in Unity, Unreal, or native (Swift / Kotlin / C++)",
                    "Have built something that runs on real hardware",
                    "Believe phones and glasses are converging — and you want to build the bridge",
                  ]}
                  bonus={["Computer vision", "On-device ML", "WebXR", "Hardware reverse-engineering"]}
                  comp="Founding equity + competitive cash"
                />
              </Reveal>
              <Reveal delay={0.08}>
                <JobCard
                  title="Founding Marketing Engineer"
                  type="Full-time · Founding"
                  location="Paris or remote (strong overlap)"
                  summary="Bridge product and the world. Build the growth engine — acquisition, attribution, content ops, AI-native campaign tooling — and the brand voice that makes PRISM impossible to ignore."
                  youWill={[
                    "Own the growth stack end-to-end: acquisition, lifecycle, attribution",
                    "Ship data pipelines, content automation, and AI-native campaign tools",
                    "Build dual funnels for creators and brands",
                    "Write the code AND craft the copy — sometimes in the same PR",
                  ]}
                  youAre={[
                    "3+ years at the intersection of marketing and engineering",
                    "Fluent in SQL, Python, and modern growth/analytics tools",
                    "Strong narrative instinct — can write a landing page that converts",
                    "Have built funnels that scaled past instincts into data",
                  ]}
                  bonus={["LLM-native workflows", "Brand & creative direction", "Performance & paid", "Lifecycle automation"]}
                  comp="Founding equity + competitive cash"
                />
              </Reveal>
            </div>

            <Reveal delay={0.15} className="mt-10 text-center">
              <p className="text-sm text-muted-foreground">
                Don&rsquo;t see your role?{" "}
                <a href="mailto:hello@prism.xyz?subject=Working%20with%20PRISM" className="text-foreground hover:text-[var(--prism)] transition-colors underline underline-offset-4">
                  Pitch us anyway.
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-32 px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 items-start">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">Contact</p>
              <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
                Get in <br />
                <span className="italic text-prism-gradient">touch.</span>
              </h2>
              <p className="mt-8 text-lg text-muted-foreground max-w-md">
                Open to brand partnerships, creator onboarding, press, and serious collaborators. Real conversations only — the kind that turn into work.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4">
                <a
                  href="mailto:hello@prism.xyz"
                  className="group flex items-center justify-between p-6 rounded-2xl bg-surface border border-border hover:border-[var(--prism)] transition-all duration-500"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Email</p>
                    <p className="font-display text-2xl group-hover:text-[var(--prism)] transition-colors">hello@prism.xyz</p>
                  </div>
                  <span className="text-2xl text-muted-foreground group-hover:text-[var(--prism)] group-hover:translate-x-1 transition-all">→</span>
                </a>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Twitter", handle: "@prism", href: "#" },
                    { label: "LinkedIn", handle: "/prism", href: "#" },
                    { label: "Instagram", handle: "@prism", href: "#" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="group block p-5 rounded-2xl bg-surface border border-border hover:border-[var(--prism)] transition-all duration-500"
                    >
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{s.label}</p>
                      <p className="font-display text-lg group-hover:text-[var(--prism)] transition-colors">{s.handle}</p>
                    </a>
                  ))}
                </div>

                <div className="p-6 rounded-2xl border border-dashed border-border">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Open to</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    {[
                      "Brand partnerships",
                      "Creator onboarding",
                      "Press inquiries",
                      "Strategic introductions",
                    ].map((line) => (
                      <li key={line} className="flex items-center gap-2">
                        <span className="text-[var(--prism)]">▸</span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* -------------------- HERO ORBITAL VISUAL -------------------- */

function OrbitalDiagram() {
  // Three concentric orbits with telemetry labels
  const orbits = [
    { r: 110, dur: 18, dot: { angle: 0 }, label: "Telemetry" },
    { r: 160, dur: 26, dot: { angle: 120 }, label: "Liveness" },
    { r: 210, dur: 34, dot: { angle: 240 }, label: "Environment" },
  ];

  return (
    <div className="relative w-full aspect-square max-w-[520px] mx-auto">
      <svg viewBox="-260 -260 520 520" className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <radialGradient id="orb-core" cx="0" cy="0" r="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="oklch(0.78 0.24 295)" stopOpacity="0.9" />
            <stop offset="50%" stopColor="oklch(0.72 0.22 285)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="oklch(0.72 0.22 285)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="orb-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.78 0.13 220)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="oklch(0.72 0.22 285)" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Glow core */}
        <circle r="80" fill="url(#orb-core)" />

        {/* Orbits */}
        {orbits.map((o) => (
          <circle
            key={o.r}
            r={o.r}
            fill="none"
            stroke="url(#orb-stroke)"
            strokeWidth="0.5"
            strokeDasharray="2 6"
            opacity="0.7"
          />
        ))}

        {/* Static crosshairs */}
        <line x1="-240" y1="0" x2="240" y2="0" stroke="oklch(1 0 0 / 0.06)" strokeWidth="0.5" />
        <line x1="0" y1="-240" x2="0" y2="240" stroke="oklch(1 0 0 / 0.06)" strokeWidth="0.5" />
      </svg>

      {/* Center verified badge */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <VerifiedBadge size={84} animate={false} />
      </motion.div>

      {/* Orbiting telemetry dots */}
      {orbits.map((o, i) => (
        <motion.div
          key={o.r}
          className="absolute left-1/2 top-1/2"
          style={{ width: 0, height: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: o.dur, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="absolute"
            style={{
              transform: `translate(-50%, -50%) rotate(${o.dot.angle}deg) translate(${o.r}px, 0) rotate(-${o.dot.angle}deg)`,
            }}
          >
            <motion.div
              className="relative"
              animate={{ rotate: -360 }}
              transition={{ duration: o.dur, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[var(--prism)] shadow-[0_0_16px_oklch(0.72_0.22_285)]" />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {o.label}
              </span>
            </motion.div>
          </div>
        </motion.div>
      ))}

      {/* Outer status ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-[var(--prism)]/20 pointer-events-none"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom status line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground whitespace-nowrap">
        <motion.span
          className="w-1.5 h-1.5 rounded-full bg-[var(--prism)]"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span>Verifying · 5-layer · live</span>
      </div>
    </div>
  );
}

/* -------------------- PILLAR VISUALS -------------------- */

function PillarVisual({ kind }: { kind: "game" | "verify" | "market" }) {
  if (kind === "game") return <GameVisual />;
  if (kind === "verify") return <VerifyVisual />;
  return <MarketVisual />;
}

function GameVisual() {
  // 4x4 grid of dots where one "moves" diagonally
  const cells = Array.from({ length: 16 });
  return (
    <div className="hidden md:block shrink-0">
      <div className="relative w-[120px] h-[120px] rounded-xl border border-border bg-surface-elevated/50 p-3">
        <div className="grid grid-cols-4 gap-2 w-full h-full">
          {cells.map((_, i) => {
            const row = Math.floor(i / 4);
            const col = i % 4;
            const isPath = row === col;
            return (
              <motion.div
                key={i}
                className="w-full aspect-square rounded-full bg-foreground/10"
                animate={
                  isPath
                    ? { background: ["oklch(1 0 0 / 0.1)", "var(--prism)", "oklch(1 0 0 / 0.1)"] }
                    : undefined
                }
                transition={{ duration: 2.4, repeat: Infinity, delay: row * 0.3, ease: "easeInOut" }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function VerifyVisual() {
  // Concentric pulsing rings with check
  return (
    <div className="hidden md:block shrink-0">
      <div className="relative w-[120px] h-[120px] flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-[var(--prism)]"
            style={{ width: 40 + i * 28, height: 40 + i * 28 }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4, ease: "easeOut" }}
          />
        ))}
        <div className="relative w-10 h-10 rounded-full bg-[var(--prism)]/15 border border-[var(--prism)] flex items-center justify-center">
          <span className="text-[var(--prism)] text-lg leading-none">✓</span>
        </div>
      </div>
    </div>
  );
}

function MarketVisual() {
  // Ascending bars (transaction / value) — staggered breathe
  const bars = [0.35, 0.55, 0.45, 0.7, 0.6, 0.85];
  return (
    <div className="hidden md:block shrink-0">
      <div className="relative w-[120px] h-[120px] rounded-xl border border-border bg-surface-elevated/50 p-3 flex items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-sm"
            style={{ background: "var(--gradient-prism)" }}
            initial={{ height: "10%" }}
            animate={{ height: [`${h * 100 * 0.6}%`, `${h * 100}%`, `${h * 100 * 0.6}%`] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------- CULTURAL MARQUEE -------------------- */

function CultureMarquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <section className="relative py-20 overflow-hidden border-y border-border bg-surface/30">
      <div className="absolute inset-y-0 left-0 w-32 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((t, i) => (
          <span
            key={i}
            className="font-display text-5xl md:text-7xl tracking-tight px-8 text-muted-foreground hover:text-[var(--prism)] transition-colors"
          >
            {t}
            <span className="inline-block mx-8 w-2 h-2 rounded-full bg-[var(--prism)] align-middle" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* -------------------- PRODUCT SHOWCASE -------------------- */

function ProductShowcase() {
  return (
    <section id="product" className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
          {/* Sticky left */}
          <div className="lg:sticky lg:top-32 self-start">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-4">What is PRISM</p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-tight">
              Three forces. <br />
              <span className="italic text-prism-gradient">One engine.</span>
            </h2>
            <p className="mt-8 text-lg text-muted-foreground max-w-md">
              PRISM is three things stacked into one product. Real-world tasks become content. Content becomes verified proof. Proof becomes a career.
            </p>
          </div>

          {/* Scrolling cards on the right */}
          <div className="space-y-6">
            {PILLARS.map((p, i) => (
              <Reveal key={p.tag} delay={i * 0.05}>
                <div className="group relative p-8 md:p-10 rounded-2xl bg-surface border border-border hover:border-[var(--prism)] transition-all duration-500 overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ background: "radial-gradient(circle at 0% 0%, oklch(0.72 0.22 285 / 0.15), transparent 70%)" }}
                  />
                  <div className="relative grid grid-cols-[1fr_auto] gap-6 items-start">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--prism)] mb-8">{p.tag}</p>
                      <h3 className="font-display text-3xl md:text-5xl tracking-tight leading-tight mb-4">{p.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-xl">{p.body}</p>
                    </div>
                    <PillarVisual kind={p.visual} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- SCROLL-LINKED LOOP -------------------- */

function ScrollLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 20%"] });

  return (
    <div ref={ref} className="relative">
      <motion.div
        className="absolute left-0 right-0 top-12 h-px hidden md:block origin-left"
        style={{
          background: "var(--gradient-prism)",
          scaleX: useTransform(scrollYProgress, [0, 1], [0, 1]),
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
        {LOOP.map((step, i) => {
          // Each step lights up when scroll progress passes its threshold
          const threshold = i / LOOP.length;
          return (
            <LoopStep
              key={step.n}
              step={step}
              progress={scrollYProgress}
              threshold={threshold}
              index={i}
            />
          );
        })}
      </div>
    </div>
  );
}

function LoopStep({
  step,
  progress,
  threshold,
}: {
  step: (typeof LOOP)[number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  threshold: number;
  index: number;
}) {
  // Map progress range that "activates" this step
  const opacity = useTransform(progress, [threshold - 0.1, threshold, 1], [0.5, 1, 1]);
  const scale = useTransform(progress, [threshold - 0.1, threshold, threshold + 0.1], [0.95, 1.05, 1]);
  const glow = useTransform(progress, [threshold - 0.1, threshold, threshold + 0.15], [0, 1, 0.6]);
  const boxShadow = useMotionTemplate`0 0 60px -10px oklch(0.72 0.22 285 / ${glow})`;

  return (
    <Reveal delay={threshold * 0.4}>
      <motion.div style={{ opacity }} className="relative">
        <motion.div
          className="relative w-24 h-24 mx-auto rounded-full bg-surface border border-border flex items-center justify-center mb-6"
          style={{ scale, boxShadow }}
        >
          <span className="font-display text-3xl text-prism-gradient">{step.n}</span>
        </motion.div>
        <h3 className="font-display text-2xl text-center mb-2">{step.title}</h3>
        <p className="text-sm text-muted-foreground text-center leading-relaxed">{step.body}</p>
      </motion.div>
    </Reveal>
  );
}

/* -------------------- AI-NATIVE SCAN LINE -------------------- */

function ScanLine() {
  return (
    <motion.div
      aria-hidden
      className="absolute inset-x-0 h-px pointer-events-none z-[1]"
      style={{
        background: "linear-gradient(90deg, transparent, oklch(0.72 0.22 285 / 0.8), transparent)",
        boxShadow: "0 0 20px oklch(0.72 0.22 285 / 0.6)",
      }}
      initial={{ top: "-2px", opacity: 0 }}
      animate={{ top: ["-2px", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 4, repeat: Infinity, repeatDelay: 6, ease: "linear", times: [0, 0.05, 0.95, 1] }}
    />
  );
}
