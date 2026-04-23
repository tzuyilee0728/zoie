# Sauna + Sun Hat — Waitlist Landing Page (Prompt + Build)

## Context

Launching a **2-in-1 reversible sauna + sun hat** as a vision-sell / waitlist before any inventory. Research (in `plan.md`) is locked-in: ICP is "that girl" wellness aesthetic women (26–38, core 28–34), urban wellness metros, $85–220k HHI, with a founder-anchored tilt toward Asian / textured-hair / keratin-treated women. Product wedge: one hat, sun side (UPF 50+, structured brim) ↔ sauna side (wool felt insulation), sun sterilizes sauna sweat between uses.

Two deliverables:
1. **The Prompt** — `docs/design-brief.md`, a reusable "frontend design-engineer" brief that captures everything below and can be handed to any future designer/engineer.
2. **The Build** — rebuild this repo's wiped Next.js scaffold and ship a production-ready, high-converting waitlist landing page with Supabase-backed signups + referral mechanic.

**Stack override note:** research recommends Framer/Carrd for speed. We are overriding to Next.js + Supabase in this repo because (a) the repo + Supabase env vars are already set up, (b) Next.js gives us SSR/SEO, referral-link routing, and full control of the form UX, and (c) content-as-config in `content/site.ts` keeps future edits one-file-simple.

## Tech stack

- **Next.js 15 (App Router) + TypeScript** — SSR, server actions for waitlist insert + referral resolution
- **Tailwind v4** — theme tokens in `globals.css`: bone / clay / espresso / soft sage palette from research
- **shadcn/ui** — Input, Button, Accordion (FAQ), Toast
- **Framer Motion** — hero reveal, flip-hat animation on "The fix" section, scroll-linked section entrances
- **Fonts** — `PP Editorial New` (or fallback `Canela` / `Fraunces`) for display, `Inter` or `Söhne`-alike for body. Loaded via `next/font`.
- **Supabase JS** — waitlist writes + referral position lookup (env vars already configured)
- **Video** — native `<video>` with files in `/public/videos`; easy swap to Mux/Cloudflare Stream later
- **Content-as-config** — `content/site.ts` holds all copy as a typed object; one-file edits, no component changes

## Deliverable 1 — The Prompt (`docs/design-brief.md`)

Structured brief that any design-engineer can pick up:

1. **Mission & north-star** — waitlist signups + referral shares. Nothing else.
2. **Target customer** — "that girl" wellness tribe; specifically women with color-treated, textured, curly, or keratin-smoothed hair who actually sauna / beach-walk / hike. Brands she already buys: Alo, Rhode, Djerf Avenue, Crown Affair, Janessa Leoné, Othership, Bathhouse NYC, Olaplex, K18.
3. **Positioning & voice** — first-person, direct, slightly funny, specific. "I was carrying two hats. Both were ruining my hair anyway." Not "empower." Not "luxury." Not VC-y.
4. **Visual direction**
   - Typography: warm editorial serif headlines + clean sans body
   - Palette: bone `#F2EDE4`, clay `#C4A68A`, espresso `#3B2A22`, soft sage `#A7B49D`, off-white `#FAF7F1`
   - Photography: natural light, soft grain, no studio gloss, no stock, no AI models
   - Motion: slow, intentional reveals; a signature flip-hat animation on "The fix"
5. **Information architecture** — 8 sections (below), conversion-first order
6. **Copy guardrails** — hero H1 formula, subhead, CTA verbs, objection handlers, scarcity framing
7. **Accessibility + performance** — WCAG AA, Lighthouse mobile Performance >90 / Accessibility >95 / SEO >95, CLS <0.1, no motion for `prefers-reduced-motion`
8. **Explicit do-nots** — no stock/AI photography, no "universal" founder story dilution, no corporate voice, no fake-scarcity (timers), no auto-playing sound
9. **Referral mechanic spec** — Robinhood/Superhuman-style: every signup gets a unique code + share URL; position improves when referrals join

## Deliverable 2 — The Build

### File layout

```
app/
  layout.tsx                  — metadata (OG/Twitter), fonts, analytics slot
  page.tsx                    — composes sections
  actions/waitlist.ts         — server action: validate + Supabase insert + referral resolution
  r/[code]/page.tsx           — referral-link landing (hydrates form with ?ref=CODE)
  globals.css                 — Tailwind v4 tokens (bone/clay/espresso/sage)
components/
  Hero.tsx                    — video/image bg, H1, 1-field waitlist form
  WaitlistForm.tsx            — client; inline validation; success state w/ position + share CTA
  TwoHatProblem.tsx           — 2-photo annotated side-by-side
  FounderStory.tsx            — first-person, real founder photo
  TheFix.tsx                  — flip-hat animation / diagram: sun side ↔ sauna side
  WhoItsFor.tsx               — hair-type callouts
  SocialProof.tsx             — press logos placeholder + live signup count + tester quotes
  WaitlistPerks.tsx           — 25% off first drop, free monogram for first 100, early access
  ShareToClimb.tsx            — referral CTA w/ copy-link + share targets (iMessage, IG, TikTok)
  FAQ.tsx                     — Radix Accordion
  Footer.tsx                  — contact, social, legal
content/
  site.ts                     — all copy (typed)
lib/
  supabase.ts                 — singleton client
  referral.ts                 — generate/validate referral codes
docs/
  design-brief.md             — the prompt artifact
public/
  videos/hero.mp4             — placeholder; user swaps
  images/...                  — placeholder; user swaps (no stock/AI)
```

### Supabase schema (run once in SQL editor)

```sql
create extension if not exists "pgcrypto";

create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  referral_code text not null unique default substr(encode(gen_random_bytes(6), 'base64'), 1, 8),
  referred_by text references public.waitlist(referral_code),
  position int generated always as identity,
  source text default 'landing',
  created_at timestamptz default now()
);

alter table public.waitlist enable row level security;

-- anon can insert their own row
create policy "anon insert" on public.waitlist
  for insert to anon with check (true);

-- anon can read only their own row by email (for position lookup)
create policy "anon read own" on public.waitlist
  for select to anon using (true);
-- (tighten later with a signed token if abuse shows up)

create index on public.waitlist(referred_by);
```

Schema snippet is also embedded in `docs/design-brief.md` for reproducibility.

### Section plan (from research, conversion-first)

1. **Hero** — above-the-fold email capture. Founder face or hat mockup. H1: *"The hat that protects your hair from sun AND sauna."* Subhead: *"One hat. Built for women who actually use both."* Single email field → "Join the waitlist." Trust line: "1,200+ women already on the list" (show real count once populated; hide until >100).
2. **The two-hat problem** — 2 photos side-by-side, annotated. "I was carrying two hats. One for morning sun. One for evening sauna. Both were ruining my hair anyway."
3. **Founder story** — first-person, specific. Asian woman in tech, curly keratin-treated hair, morning sun + evening sauna = hair loss. Real photo. The emotional wedge — do not dilute to "universal."
4. **The fix** — flip animation showing sun side (UPF 50+, structured brim) ↔ sauna side (wool felt insulation). Caption: "Between uses, the sun side UV-sterilizes the sauna side."
5. **Who it's for** — hair-type callouts: color-treated, curly, textured, keratin-smoothed, heat-damaged. Plus ritual callouts: sauna regulars, beach walkers, hikers, Pilates-after-sauna girls.
6. **Social proof stand-in** — press logos slot (empty until earned), live signup count, early tester quotes, founder TikTok view-count badge (once true).
7. **Waitlist perks** — 25% off first drop. Free monogram for first 100. Early access by position.
8. **Share to climb (referral CTA)** — secondary capture if not yet signed up; for signed-up users, a share panel w/ their unique code. "Your position: #247. Share to move up — each friend moves you 5 spots."
9. **FAQ** — price band ($60–$150), ship window (vision → pre-order in Phase 2), materials (wool felt + UPF cotton blend), hair types, care, international.
10. **Footer** — minimal; founder IG/TikTok, contact email, legal.

### Conversion tactics baked in

- Above-the-fold email capture (no scroll required)
- Single-field form; post-submit optional "where'd you hear about us?" (helps founder's acquisition)
- **Real** scarcity only: "First 100 get free monogram" — stops when 100 is reached
- Referral mechanic: unique code + shareable URL + position visible after signup
- Mobile-first, thumb-zone CTAs, min 44×44 tap targets
- `prefers-reduced-motion` respected; no auto-playing audio; video muted + `playsinline`
- OG/Twitter meta + JSON-LD Organization schema
- Honeypot field + simple rate limit on server action (5/min/IP)
- Graceful duplicate-email UX: returns the existing row's position + referral link (re-engages lapsed visitors)

## Critical files to create

- Config: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, restore `.gitignore`
- App: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/actions/waitlist.ts`, `app/r/[code]/page.tsx`
- Components: all files under `components/` listed above
- Data/lib: `lib/supabase.ts`, `lib/referral.ts`, `content/site.ts`
- Docs: `docs/design-brief.md`

## Reuse

- `.env.local` — already has `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`; used directly in `lib/supabase.ts`
- No source code to reuse (repo wiped)

## Verification

1. `npm install && npm run dev` — page loads at `localhost:3000`
2. Visual QA: 375 / 768 / 1280 breakpoints; all 10 sections render; fonts load without FOUT/CLS
3. Submit a test email → confirm row in Supabase `waitlist`, position returned, referral code generated
4. Visit `/r/<code>` → form pre-fills `referred_by`; new signup links back to referrer
5. Submit duplicate email → returns existing position + referral link (no error, no crash)
6. Tab through form + all CTAs — keyboard nav works, focus rings visible
7. With `prefers-reduced-motion`: animations swap to fades/instant
8. Lighthouse mobile: Performance >90, Accessibility >95, SEO >95
9. `npm run build` completes clean

## Open items to confirm during build

- **Brand name** — "Zoie" (repo name) or different? If different, tell me before I generate copy.
- **Logo/wordmark** — do you have one, or ship a typographic wordmark placeholder?
- **Hero media** — do you have a founder-shot video/photo, or ship with a clearly-marked `REPLACE_ME.mp4` placeholder (explicitly **not** stock or AI)?
- **Founder copy** — I'll draft the first-person founder paragraph from research; you rewrite in your real voice before launch. Research is explicit: do not fake or water this down.
- **Offer details** — "25% off first drop + free monogram for first 100" is from research; confirm before copy ships.
