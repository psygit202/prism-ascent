import { Link } from "@tanstack/react-router";
import { VerifiedBadge } from "@/components/VerifiedBadge";

export function Footer() {
  return (
    <footer className="relative border-t border-border mt-32">
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: "var(--gradient-prism)", opacity: 0.4 }} />
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <VerifiedBadge size={40} animate={false} />
              <span className="font-display text-3xl tracking-tight">PRISM</span>
            </div>
            <p className="mt-6 font-display text-2xl leading-tight max-w-md">
              Become unrecognizable. <br />
              <span className="text-prism-gradient">Get paid for the proof.</span>
            </p>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">The Game</h4>
            <ul className="space-y-3">
              <li><Link to="/how-it-works" className="hover:text-[var(--prism)] transition-colors">How It Works</Link></li>
              <li><Link to="/ranks" className="hover:text-[var(--prism)] transition-colors">Ranks</Link></li>
              <li><Link to="/manifesto" className="hover:text-[var(--prism)] transition-colors">Manifesto</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">For</h4>
            <ul className="space-y-3">
              <li><Link to="/for-creators" className="hover:text-[var(--prism)] transition-colors">Creators</Link></li>
              <li><Link to="/for-brands" className="hover:text-[var(--prism)] transition-colors">Brands</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">More</h4>
            <ul className="space-y-3">
              <li><Link to="/why-now" className="hover:text-[var(--prism)] transition-colors">Why Now</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} PRISM. Built for the people doing the work.</p>
          <p>Niranjan Sawant — AR/VR/MR + GenAI · Paris</p>
        </div>
      </div>
    </footer>
  );
}
