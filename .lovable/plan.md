# PRISM — Cinematic Marketing Site

A 7-page React site that sells belief before mechanics. Dark, kinetic, premium. Built page-by-page as designed experiences — not scroll sections — sharing a magnetic nav, animated route transitions, and a recurring "PRISM Verified" sacred symbol.

## Design system

- **Canvas**: deep near-black (`oklch(0.08 0.01 270)`), elevated surfaces in graphite, hairline borders at low opacity.
- **Accent**: one confident glowing accent — prismatic cyan-violet (`oklch(0.72 0.22 280)`) with a `--shadow-glow` token (radial accent bloom) and `--gradient-prism` (cyan → violet → magenta) for the sacred moments only.
- **Rank tiers** as semantic tokens, escalating from dull to radiant:
  - F muted gray → D bronze → C steel → B electric blue → A violet → S prismatic gradient with bloom.
- **Type**: movie-title hierarchy. Display = Instrument Serif (editorial weight for Manifesto/heroes), UI = Inter Tight. Tracking tightened, sizes confident (clamp 4rem–9rem for heroes).
- **Motion tokens**: `--ease-cinematic` (custom cubic-bezier), durations 600–1200ms for transitions, 200–400ms for micro.
- All tokens declared in `src/styles.css` (oklch) and registered in `@theme inline`. Zero hex/tailwind color literals in components.

## Tech & libraries

- TanStack Start (already wired) + file-based routes under `src/routes/`.
- **Framer Motion** for page transitions, scroll-driven reveals, layout animations, the rank ladder, and the verification demo.
- **@react-spring/web** or Motion's `useScroll` + `useTransform` for parallax. (Single lib: Framer Motion only — keeps bundle lean.)
- No new heavy deps beyond `framer-motion`.

## Route architecture

```
src/routes/
  __root.tsx          → shell: <Nav/>, <PageTransition><Outlet/></PageTransition>, <Footer/>
  index.tsx           → Home
  how-it-works.tsx    → How It Works
  ranks.tsx           → Ranks (showpiece ladder)
  for-creators.tsx    → For Creators (hot palette shift)
  for-brands.tsx      → For Brands (cool palette shift, verification demo)
  why-now.tsx         → Why Now (animated counters)
  manifesto.tsx       → Manifesto
```

Each route sets its own `head()` with unique title/description/og — no shared metadata.

## Shared components

- `src/components/nav/TopNav.tsx` — fixed, blurred-glass, magnetic CTA button ("Claim your rank") that nudges toward cursor.
- `src/components/nav/Footer.tsx` — minimal, type-driven, verified badge mark, founder line.
- `src/components/PageTransition.tsx` — Framer `AnimatePresence` keyed on route; mask-reveal + subtle scale, 700ms cinematic ease.
- `src/components/VerifiedBadge.tsx` — the sacred symbol, animatable (idle shimmer + "stamp" variant).
- `src/components/Reveal.tsx` — scroll-triggered fade/translate primitive.
- `src/components/Parallax.tsx` — `useScroll` + `useTransform` wrapper.
- `src/components/CountUp.tsx` — number that counts when in view.
- `src/components/RankBadge.tsx` — F/D/C/B/A/S badge with tier-specific glow.
- `src/components/MagneticButton.tsx` — cursor-attracted CTA.

## Page-by-page build

### 1. Home
- Full-viewport hero: tagline "Become unrecognizable." / "Get paid for the proof." in two oversized lines, prismatic gradient sweep on second line. One-line promise: "The real world is now the arena." Single magnetic CTA.
- Below fold: 3 pillar teaser cards (Real-Life Game / Verification Moat / Marketplace), each links to its page with hover-lift + accent edge.
- Cultural proof beat: kinetic marquee of stats — Winter Arc, The Great Lock In, 250M+ views, POV glasses growth — with animated counters.
- No feature dump.

### 2. How It Works
- Hero: "The world is the game board."
- Loop visualization: Do → Capture → Verify → Post → Rank up — 5 nodes connected by an animated path that draws on scroll.
- Task taxonomy grid: classes (Athlete, Explorer) × flavors (Easy, Risk, Weird, Help, Courage) as an interactive matrix.
- Boss Levels showcase: 3 dark cards (3-min ice plunge, 100 burpees for time, 20-min no-map nav) with "the intensity is the content" headline.

### 3. Ranks (showpiece)
- **The ladder**: vertical F→S stack, each rung lights up as it enters viewport; clicking expands a panel with meaning, unlocks, payout band. S rung uses the full prismatic gradient + bloom.
- Sticky side rail showing current rung as you scroll.
- Payout ladder visualized as a bar chart that fills on scroll: D $50–$200 … S $20K+.
- Hook copy: "You earn the right to be sponsored. Money enters late. That's the point."

### 4. For Creators (hot palette shift)
- Tonal accent shifts warmer: ember/magenta overlays via a scoped CSS variable override on the route root.
- Hero: "You're already doing the work for free. Now do it with structure — and get paid."
- Sections: Destiny / Adrenaline / Belonging — three emotional pillars with imagery placeholders + kinetic type.
- Streaks visualizer (animated flame counter), F→career path diagram.
- Pricing as power-ups: Free / Pro $12 / Apex $30, each card with unlock list. Apex card has the prism glow.
- Strong creator CTA: "Start your arc."

### 5. For Brands (cool palette shift)
- Scoped override to colder tones (steel, ice-cyan), more whitespace, more numbers.
- Hero: "Influencer marketing is built on a lie. Buy proof instead."
- Red Bull thesis section: "Red Bull spent billions to prove authenticity sells. We make it infrastructure."
- **Verification demo (showpiece)**: live-feeling 5-step check resolving to Verified ✓.
  - Continuous telemetry → Random liveness → Environment cross-reference → Behavioral baseline → Human-audited Integrity Layer.
  - Each step animates with progress + check; final stamp = VerifiedBadge in "stamp" mode.
  - "Run like anti-cheat at Valve/Riot — ~85% auto, ~12% AI, ~3% human."
- Labor-market framing: leaderboard quality scales with rank, 25% take rate, gambling/crypto banned.
- "Plaid for authentic content." Brand CTA: "Commission verified proof."

### 6. Why Now
- Hero: "The killer app for smart glasses is becoming a better human."
- Hardware timeline: Meta Ray-Ban Display API (now) → Samsung Galaxy Glasses on Android XR (late 2026) → Google + Apple (horizon) as a horizontal animated track.
- The fusion equation: proven POV content + programmable glasses + Gen Z self-improvement = PRISM. Visualized as 3 streams merging.
- Market comparables with `<CountUp>`: Duolingo $40B, Whoop $3.6B, Strava $1.5B.

### 7. Manifesto
- Full-bleed editorial type, near-black with single prismatic line accent.
- Long-form, paragraph-by-paragraph reveal on scroll, Instrument Serif at display sizes.
- Final CTA — the strongest on the site.
- Founder credit line at bottom: "Niranjan Sawant — AR/VR/MR + GenAI · Paris."

## Page transitions

`PageTransition` wraps `<Outlet/>` with `AnimatePresence mode="wait"`:
- Exit: opacity → 0 + slight scale-down + mask sweep (~500ms)
- Enter: prismatic-line wipe across viewport + content fade-up (~700ms)
- Route key derived from `useLocation().pathname`.

## Responsive & performance

- Mobile-first; hero type uses `clamp()`; ladder collapses to single column with snap-scroll.
- Framer Motion `useReducedMotion` respected everywhere.
- Heavy decorative gradients use CSS, not images.
- All counters/animations gated by `useInView` with `once: true` to avoid jank.
- No external image dependencies — placeholders generated via `imagegen` for POV/glasses moments (1 hero per page, max).

## Build order

1. Tokens + global styles + fonts + base layout shell (Nav, Footer, PageTransition).
2. Shared primitives (Reveal, Parallax, CountUp, MagneticButton, VerifiedBadge, RankBadge).
3. Home → How It Works → Ranks (showpiece) → For Creators → For Brands (verification demo) → Why Now → Manifesto.
4. Generate hero images (1 per page where needed).
5. Mobile polish pass + reduced-motion pass.

## Out of scope

- Real auth / backend / payments.
- Real video — POV moments are stylized stills + motion treatment.
- The product app itself (this is the public marketing site).
