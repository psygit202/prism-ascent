import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { VerifiedBadge } from "@/components/VerifiedBadge";

export const Route = createFileRoute("/manifesto")({
  head: () => ({
    meta: [
      { title: "Manifesto — PRISM" },
      { name: "description", content: "PRISM is a movement, not an app. A return to belief. Become unrecognizable. Get paid for the proof." },
      { property: "og:title", content: "Manifesto — PRISM" },
      { property: "og:description", content: "A return to belief. The real world is the only thing that counts." },
      { property: "og:url", content: "/manifesto" },
    ],
    links: [{ rel: "canonical", href: "/manifesto" }],
  }),
  component: Manifesto,
});

const STANZAS = [
  "We are tired of pretending.",
  "Tired of feeds full of people who don't use the things they sell. Tired of metrics that lie. Tired of effort that gets no receipt and frauds that get the bag.",
  "The real world doesn't lie.",
  "It is cold at 4°C. The hill is steep. The mile takes 6 minutes or 9. There is no caption that changes any of it.",
  "We built PRISM because authenticity needs an engine.",
  "An engine that turns real effort into proof, and proof into reputation, and reputation into a living. Not a feed. A ladder.",
  "Become unrecognizable.",
  "Then get paid for the proof.",
];

function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      <section className="relative pt-32 pb-16 px-6 lg:px-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 20%, oklch(0.72 0.22 285 / 0.18), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-[1200px]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--prism)] mb-8">07 · Manifesto</p>
            <h1 className="font-display italic text-[clamp(4rem,14vw,14rem)] leading-[0.85] tracking-tight">
              A return <br />
              to <span className="text-prism-gradient">belief.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* STANZAS */}
      <section ref={ref} className="relative py-24 px-6 lg:px-10">
        <motion.div
          className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 origin-top hidden md:block"
          style={{ background: "var(--gradient-prism)", scaleY: lineScale }}
        />
        <div className="relative mx-auto max-w-3xl">
          {STANZAS.map((s, i) => {
            const big = i % 2 === 0;
            return (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className={`mb-16 ${
                  big
                    ? "font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] tracking-tight italic"
                    : "text-lg md:text-2xl leading-relaxed text-muted-foreground"
                }`}
              >
                {s}
              </motion.p>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-40 px-6 lg:px-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, oklch(0.72 0.22 285 / 0.25), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <Reveal>
            <VerifiedBadge size={80} className="mb-12" />
            <h2 className="font-display italic text-[clamp(3rem,10vw,9rem)] leading-[0.9] tracking-tight">
              The proof is <br />
              <span className="text-prism-gradient">the point.</span>
            </h2>
            <div className="mt-16 flex flex-wrap gap-4 justify-center">
              <Link to="/ranks"><MagneticButton>Claim your rank</MagneticButton></Link>
              <Link to="/for-brands"><MagneticButton variant="ghost">Commission proof</MagneticButton></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="relative py-20 px-6 lg:px-10 border-t border-border">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Founder</p>
            <p className="font-display text-3xl md:text-4xl tracking-tight">Niranjan Sawant</p>
            <p className="mt-3 text-muted-foreground">AR / VR / MR developer · GenAI engineer · Paris</p>
            <p className="mt-6 text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Building at the intersection where smart glasses, verification systems, and the culture of becoming finally line up.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
