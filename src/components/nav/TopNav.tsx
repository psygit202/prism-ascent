import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";
import { VerifiedBadge } from "@/components/VerifiedBadge";

const NAV = [
  { to: "/how-it-works", label: "How It Works" },
  { to: "/ranks", label: "Ranks" },
  { to: "/for-creators", label: "Creators" },
  { to: "/for-brands", label: "Brands" },
  { to: "/why-now", label: "Why Now" },
  { to: "/manifesto", label: "Manifesto" },
] as const;

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <VerifiedBadge size={28} animate={false} />
          <span className="font-display text-2xl tracking-tight">PRISM</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => {
            const active = path === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="relative px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-surface-elevated"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative ${active ? "text-foreground" : ""}`}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link to="/ranks" className="inline-block">
            <MagneticButton variant="primary" className="!px-5 !py-2.5 !text-sm">
              Claim your rank →
            </MagneticButton>
          </Link>
        </div>

        <button
          className="lg:hidden p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-px bg-foreground transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`h-px bg-foreground transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-px bg-foreground transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-3 text-xl font-display tracking-tight border-b border-border last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/ranks" className="mt-6 inline-block self-start">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium">
                  Claim your rank →
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
