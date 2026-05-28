import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export interface JobCardProps {
  title: string;
  type: string;
  location: string;
  summary: string;
  youWill: string[];
  youAre: string[];
  bonus?: string[];
  comp: string;
  applyHref?: string;
}

export function JobCard(props: JobCardProps) {
  const [open, setOpen] = useState(false);
  const id = props.title.toLowerCase().replace(/\s+/g, "-");

  return (
    <div
      className={`group relative rounded-2xl border bg-surface transition-all duration-500 overflow-hidden ${
        open ? "border-[var(--prism)]" : "border-border hover:border-foreground/30"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={`${id}-body`}
        className="w-full text-left p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--prism)]">
                Founding role
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--prism)] animate-pulse" />
                Hiring now
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl lg:text-4xl tracking-tight leading-tight">
              {props.title}
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              {props.type} · {props.location}
            </p>
          </div>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl text-muted-foreground group-hover:text-foreground transition-colors shrink-0"
            aria-hidden
          >
            +
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-body`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-8 border-t border-border pt-8 space-y-8">
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-3xl">
                {props.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                    You will
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed">
                    {props.youWill.map((line) => (
                      <li key={line} className="flex gap-3">
                        <span className="text-[var(--prism)] shrink-0">▸</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                    You are
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed">
                    {props.youAre.map((line) => (
                      <li key={line} className="flex gap-3">
                        <span className="text-[var(--prism)] shrink-0">▸</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {props.bonus && props.bonus.length > 0 && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
                    Bonus
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {props.bonus.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center px-3 py-1.5 rounded-full text-xs border border-border bg-surface-elevated"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">
                    Comp
                  </p>
                  <p className="font-display text-xl text-prism-gradient">{props.comp}</p>
                </div>
                <a
                  href={props.applyHref ?? `mailto:hello@prism.xyz?subject=${encodeURIComponent("Application — " + props.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:bg-[var(--prism)] transition-colors"
                >
                  Apply
                  <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
