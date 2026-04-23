# Zoie — Design Brief (the "super awesome frontend design-engineer" prompt)

> Hand this file to any designer/engineer/AI and they should be able to rebuild or extend this site without asking a single follow-up. Copy lives in `content/site.ts` — don't duplicate it here; reference it.

## 1. Mission & north-star

**One metric: email signups to the waitlist.** Not page views, not scroll depth, not time-on-site. Every pixel and every word earns its place by pushing toward email capture OR referral share.

Secondary metric: **referral rate** (shared link → new signup). The referral mechanic is a multiplier on the primary metric, not a separate funnel.

## 2. What we're selling (and what we're not)

We're selling a **vision** right now, not a SKU. The product — a reversible 2-in-1 sun + sauna hat — is prototyped but not in production. The waitlist is the demand signal that unlocks manufacturing. **Never imply the hat is in stock or available to purchase.**

The wedge claim:
- **Sun side** — UPF 50+ weave, structured brim, packs flat
- **Sauna side** — 100% merino wool felt, insulates scalp up to 220°F
- **Flip between uses** — the sun side UV-sterilizes the sauna side

## 3. Target customer

From `plan.md` research. The universal copy hook is **any woman with color-treated, textured, curly, or keratin-smoothed hair who actually uses both sun and sauna rituals.** The founder-anchored specificity (Asian, in tech, keratin, two-hat problem) is the emotional wedge — **do not dilute it to "everyone."**

She is:
- 26–38 (core 28–34), urban wellness metros (NYC, LA, SF, Austin, Miami, Seattle, Toronto)
- HHI $85–220k, spends $100+/mo on wellness
- "That girl" / Pink Pilates Princess / matcha girl tribe
- Buys Alo, Rhode, Djerf Avenue, Crown Affair, Janessa Leoné, Othership, Bathhouse NYC, Olaplex, K18
- Suspicious of VC-y brand voice, rejects utility/Slavic-banya sauna aesthetic

## 4. Voice & tone

- **First person, specific, slightly funny.** Write like she texts her group chat.
- **Not** "empower." **Not** "luxury." **Not** "revolutionary."
- Concrete over abstract. "I was carrying two hats" beats "designed for multi-ritual women."
- Never fake-scarcity. "First 100 get the monogram" only works if we actually stop at 100.

## 5. Visual system

Tokens are defined in `app/globals.css` under `@theme`. Do not hardcode hex values in components — use the tokens.

| Token | Value | Use |
|---|---|---|
| `--color-bone` | `#f2ede4` | Section backgrounds |
| `--color-cream` | `#faf7f1` | Page background, hero fill |
| `--color-clay` / `-clay-dark` | `#c4a68a` / `#a88a6e` | Sun side accent, warmth |
| `--color-sage` / `-sage-soft` | `#a7b49d` / `#c8d1c0` | Sauna side accent, calm |
| `--color-espresso` / `-espresso-soft` | `#3b2a22` / `#5a4438` | Primary text, buttons |
| `--color-ink` | `#1a1411` | Highest-contrast text |

**Typography**
- Display: Aesthetic (custom local font in `app/fonts/`, loaded via `next/font/local`)
- Sans: Inter
- H1 is always display; body is always sans.
- Use `text-balance` on H1/H2 for short lines; `text-pretty` on body paragraphs.

**Photography & media**
- Natural light, soft grain. No studio gloss.
- **No stock photography. No AI-generated people.** Research is explicit. Use flat-color placeholders until founder ships real photos.
- Founder photo on FounderStory section is non-negotiable for launch — it is the conversion engine.

**Motion**
- Slow, intentional reveals (`0.5–0.7s`, `easeOut`)
- Signature moment: **flip-hat interaction** on `TheFix` section (sun ↔ sauna)
- Respect `prefers-reduced-motion` — swap animation for instant states (already handled in `globals.css`)

## 6. Information architecture

Ten sections, in this order. Do not reorder without running an A/B test.

1. **Hero** (`components/Hero.tsx`) — above-the-fold email capture. No scroll required.
2. **Two-Hat Problem** (`components/TwoHatProblem.tsx`) — name the pain.
3. **Founder Story** (`components/FounderStory.tsx`) — emotional wedge.
4. **The Fix** (`components/TheFix.tsx`) — interactive flip demo.
5. **Who It's For** (`components/WhoItsFor.tsx`) — self-identification.
6. **Social Proof** (`components/SocialProof.tsx`) — live count + tester quotes.
7. **Waitlist Perks** (`components/WaitlistPerks.tsx`) — 25% off + monogram + position.
8. **Share to Climb** (`components/ShareToClimb.tsx`) — secondary capture + referral.
9. **FAQ** (`components/FAQ.tsx`) — remove last blockers.
10. **Footer** (`components/Footer.tsx`).

## 7. Data & forms

### Supabase schema (run once in the SQL editor)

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

create policy "anon insert" on public.waitlist
  for insert to anon with check (true);

create policy "anon read own" on public.waitlist
  for select to anon using (true);

create index on public.waitlist(referred_by);
```

### Server action (`app/actions/waitlist.ts`)
- Validates email format
- Honeypot field (`company`) blocks bots silently
- Returns `{ position, referralCode, alreadyJoined }`
- Duplicate email returns the existing row — no error, no crash

### Referral
- `/r/[code]` route pre-fills `referred_by` into the form
- On successful signup, form flips to a "you're in" panel with the user's position + copyable share link

## 8. Accessibility & performance targets

- **WCAG AA** — tab through every CTA, visible focus rings, semantic headings
- **Lighthouse (mobile):** Performance > 90, Accessibility > 95, SEO > 95
- **CLS < 0.1** — font-display: swap, reserved image/video dimensions
- `prefers-reduced-motion` short-circuits animations (see `globals.css`)
- Hero video (when added): `muted playsinline loop preload="none"` with poster image

## 9. Explicit do-nots (from research)

- ❌ No stock photography
- ❌ No AI-generated models
- ❌ No VC-y "revolutionary", "empower", "luxury" language
- ❌ No fake countdown timers
- ❌ No auto-playing audio
- ❌ Do not pivot the founder story to "universal" — keep the Asian / keratin / tech / two-hat specificity
- ❌ No Shopify / storefront yet — this is a vision + waitlist page only

## 10. How to ship new copy changes

Open `content/site.ts`. Edit. Deploy. That's it. No component changes needed for pure copy updates.

If a new section is needed:
1. Add its copy block to `content/site.ts` with typed structure
2. Create a component in `components/` that consumes that copy
3. Import and place it in `app/page.tsx`
4. Never hardcode copy in components

## 11. Launch checklist

- [ ] Supabase schema SQL run in production project
- [ ] `.env.local` → production env vars set in Vercel
- [ ] Real founder photo swapped into `FounderStory`
- [ ] Real hero media (video or photo) swapped into `Hero`
- [ ] Real tester quotes replacing placeholders in `content/site.ts` → `proof.quotes`
- [ ] Social URLs in `content/site.ts` → `footer.socials` confirmed
- [ ] OG image at `/public/images/og.jpg` (1200×630)
- [ ] Domain pointed, HTTPS active
- [ ] First test signup → confirm row in Supabase + share link works
- [ ] Lighthouse mobile audit passes target gates
