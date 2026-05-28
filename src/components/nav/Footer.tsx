import { Link } from "@tanstack/react-router";
import { VerifiedBadge } from "@/components/VerifiedBadge";

const SECTIONS = [
  { href: "#product", label: "Product" },
  { href: "#how", label: "How it works" },
  { href: "#ladder", label: "Ladder" },
  { href: "#team", label: "Team" },
  { href: "#careers", label: "Careers" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border mt-32">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: "var(--gradient-prism)", opacity: 0.4 }} />
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6">
            <Link to="/" className="inline-flex items-center gap-3">
              <VerifiedBadge size={40} animate={false} />
              <span className="font-display text-3xl tracking-tight">PRISM</span>
            </Link>
            <p className="mt-6 font-display text-2xl leading-tight max-w-md">
              Become who you said you&rsquo;d be. <br />
              <span className="text-prism-gradient">Prove it.</span>
            </p>
            <a
              href="mailto:hello@prism.xyz"
              className="mt-8 inline-block font-mono text-sm text-muted-foreground hover:text-[var(--prism)] transition-colors"
            >
              hello@prism.xyz
            </a>
          </div>
          <div className="md:col-span-6">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Map</h4>
            <ul className="grid grid-cols-2 gap-3">
              {SECTIONS.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="hover:text-[var(--prism)] transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} PRISM. Built for the people doing the work.</p>
          <p>Niranjan Sawant — AR/VR/MR + AI consultant · Paris</p>
        </div>
      </div>
    </footer>
  );
}
