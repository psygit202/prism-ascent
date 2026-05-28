import { AnimatePresence, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      >
        {/* Prismatic sweep on enter */}
        <motion.div
          className="fixed inset-0 z-[60] pointer-events-none"
          style={{ background: "var(--gradient-prism)", originX: 0 }}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
