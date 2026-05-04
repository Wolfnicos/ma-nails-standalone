# Handoff: M&A Nail Design — Salon Website (Nantes, France)

## Overview

Multilingual (FR / RO / EN) website for **M&A Nail Design**, a nail studio in Nantes, France, owned by Ana-Maria. Full client-facing experience: browse services, book online, explore a style gallery, chat with an AI advisor, manage account, change preferences. Brand identity from the salon's printed business card: **deep navy + gold geometric line work**.

Real salon data baked into the design (do not change without asking the owner):
- Name: **M&A Nail Design**
- City: Nantes, France
- Phones: `06 28 79 96 30` and `07 66 65 99 37`
- Email: `designnail469@gmail.com`
- Instagram: `@nailsdesign_madaetana`
- Tagline: *"Une équipe dédiée à votre beauté. Qualité premium. Hygiène irréprochable. Des ongles sublimes, en toute confiance."*

## About the Design Files

The files in this bundle are **design references created in HTML/JSX** — prototypes that show intended look and behavior. **Do not ship them directly.** Recreate the designs in the target codebase's existing environment (Next.js, Vue/Nuxt, Astro, SvelteKit, etc.) using its established patterns and component libraries.

If no codebase exists yet, recommended stack: **Next.js 14+ (App Router) + TypeScript + Tailwind + shadcn/ui** for primitives, **Cal.com**-style booking, **Resend** for confirmation emails, **Anthropic API** server-side for the AI assistant.

## Fidelity

**High-fidelity.** Final colors, typography, spacing, layout, copy, and interaction states are decided. Recreate pixel-perfect, but use the target codebase's design system for primitives — don't copy the raw CSS as-is.

## Tech the prototype uses (reference only — do not copy)

- Single-page React 18 + Babel standalone (browser-transpiled JSX)
- `window.claude.complete()` for the AI bot — replace with a real `/api/chat` route hitting Anthropic API server-side
- localStorage for language persistence — replace with cookie/session storage
- Inline SVG nail-art tiles as **placeholders for real photographs** — swap in real photos when delivered

## Pages / Routes

All pages share a sticky header (logo, nav, language switcher, account icon, settings icon) and footer.

### 1. `/` Home
Composite page: Hero → Services → Gallery → Reviews → Instagram → Contact stacked.

### 2. `/services` Services & Pricing
Three categories: Hands, Nail art, Feet. Each row clickable → preselects service in `/booking`.

| Service | Size | Price | Duration |
|---|---|---|---|
| Pose complète gel/chablon | S/M | 45€ | 90 min |
| Pose complète gel/chablon | L/XL | 55€ | 105 min |
| Remplissage | — | 35€ | 75 min |
| Semi-permanente | — | 30€ | 60 min |
| Rubber base | — | 35€ | 70 min |
| Pose gel ongle naturel | — | 35€ | 70 min |
| Manucure simple | — | 20€ | 30 min |
| Toutes les déposes | — | 5€ | 20 min |
| Forfait nail art (toutes les ongles) | — | 10€ | 30 min |
| Modèle french | — | 5€ | 15 min |
| Modèle babyboomer | — | 5€ | 15 min |
| Semi-permanent pieds | — | 30€ | 45 min |
| Pédicure rubber base | — | 35€ | 60 min |

Source of truth: `data.js` → `SALON_DATA.services`.

### 3. `/gallery` Style Gallery
Filter chips: All, French, Babyboomer, Nail art, Natural, Chrome, Couleur, Mariage. Each tile = stylized SVG (replace with real photo) + name + tag + heart (like). Click → style detail.

### 4. `/booking` 3-step booking
- **Step 1**: Service dropdown
- **Step 2**: Calendar (Mondays + Sundays disabled — closed; past dates disabled). Time slots: `09:30, 10:30, 11:30, 13:00, 14:00, 15:00, 16:00, 17:00, 18:00`. Wire to real availability.
- **Step 3**: Form (first/last name, email, phone, optional notes)
- Sticky right-rail summary
- Submit → confirmation screen + send email (Resend / SendGrid)

### 5. `/about` Salon story + 3-member team grid (Ana-Maria, Luna, Elena).

### 6. `/journal` Blog list (3 starter posts in `data.js`).

### 7. `/contact` Address, hours (Tue–Sat 9:30–19:00), phones, email, IG, abstract SVG map placeholder. Replace with **Google Maps embed** at the real address.

### 8. `/gift` Gift cards: 50€, 80€, 120€, 200€. Click → Stripe Checkout.

### 9. `/account` Login/Register tabs → dashboard: next appointment, loyalty (X/10), history, sign out.

### 10. `/settings` Language radio, email/SMS/newsletter toggles.

### 11. AI Chat — floating launcher (bottom-right)
"Léa" advisor. Suggested prompts on first open. Bot can:
- Recommend a style (renders inline style card → `/gallery/[id]`)
- Quote prices/durations
- Answer questions (hours, hygiene, product differences)
- Trigger booking (renders "Book now" CTA → `/booking`)

System prompt + JSON action protocol in `chatbot.jsx`. **Move to a server route** (`/api/chat`) using Anthropic's Messages API — never expose API keys client-side.

## Languages — i18n

Three locales: `fr` (primary), `ro`, `en`. Full dictionary in `i18n.js` (~600 keys). Use `next-intl` or `i18next` in production. Persist choice in cookie `ma_lang`.

## Design Tokens

### Colors (CSS custom properties)

```
--navy-0:  #050d1a   /* deepest, footer bg */
--navy-1:  #0a1929   /* app canvas */
--navy-2:  #0f2238   /* card surface */
--navy-3:  #163049   /* hover surface */
--navy-4:  #1f3d5c

--gold-0:  #d4a857   /* primary accent — borders, prices, CTAs */
--gold-1:  #e8c478   /* hover */
--gold-2:  #b8893d   /* pressed */
--gold-3:  #f5dca0

--ivory-0: #fdfaf3   /* primary text */
--ivory-1: #f5efe2
--ivory-2: #ebe1cb

--bd-gold: rgba(212,168,87,0.35)
--bd-gold-strong: rgba(212,168,87,0.7)
```

### Typography

- **Display**: `Cormorant Garamond` 400/500/600 (Google Fonts)
- **Body / UI**: `Manrope` 300-700 (Google Fonts)
- **Script accent**: `Italianno` (Google Fonts) — used for "au bout des doigts" in hero

Sizes: H1 `clamp(48px, 7vw, 96px)`, H2 `clamp(36px, 4.5vw, 64px)`, H3 `clamp(24px, 2.5vw, 32px)`, Body 15px/1.6, Eyebrow 11px uppercase tracked 0.22em.

All numbers: `font-variant-numeric: tabular-nums`.

### Spacing / borders / radii / motion

- 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96
- Section vertical padding: 96px desktop / 64px tablet
- 1px hairline borders standard. Max radius 6px (sharp aesthetic). Pills only for heart icon + chat launcher (`999px`).
- Shadows whisper-quiet — most elevation = bg-step. `--shadow-card: 0 18px 48px -16px rgba(0,0,0,0.55)`, `--shadow-modal: 0 32px 80px -20px rgba(0,0,0,0.8)`, `--shadow-gold: 0 0 32px -4px rgba(212,168,87,0.4)`.
- Motion: 120ms hover, 200ms modal/chat, 240ms card lift. Easing `cubic-bezier(0.22, 0.61, 0.36, 1)`. No bounces, no parallax.

### Signature visual element

**Geometric gold lines on navy** — from the printed business card. Thin (0.5–1px) gold lines crossing the page diagonally with small dot intersections. Implemented as a fixed full-viewport SVG (`BackgroundLines` in `components.jsx`). **Recreate this — it is the brand.**

Cards use **L-shaped gold corner ornaments** — see `.card.cornered` in `styles.css`.

## Interactions

- Language switch: instant, no reload
- Booking calendar: click day → slots appear; click slot → highlights
- Gallery filter: instant client-side filter
- Like (heart): toggles, persist to localStorage / user account
- Chat launcher: pulse dot, opens 420×640 panel (responsive on mobile)
- Toast: bottom-center, 2.4s auto-dismiss

## State

Global / URL:
- `lang` ('fr' | 'ro' | 'en') — persisted
- `page` (route)
- `user` (auth)
- `liked: number[]` (gallery items)
- `pickedService`, `pickedStyle` (cross-page handoffs)
- `settings: { email, sms, news }`

Booking flow has internal step state.

## Assets

- **Logo**: SVG approximation in `components.jsx` (`LogoMark`). Replace with the real wordmark.
- **Nail-art tiles**: 6 procedural SVG variants (`NailArtTile`) used in gallery, blog, Instagram, chat. **Replace all with real photographs.**
- **Map**: hand-drawn SVG → replace with Google Maps embed.

## Things to ask the owner before launch

1. Exact street address in Nantes (only city is known)
2. Real photos: storefront, team, every service, gallery styles
3. Real logo files
4. Stripe / payment account for gift cards & deposits
5. Calendar source of truth (Google Cal? Cal.com? in-house DB?)
6. Sending email domain (use `noreply@manaildesign.fr` for sending — needs DNS)
7. Legal pages (mentions légales, RGPD/CNIL privacy, CGU)
8. AI bot cost cap & rate limit per IP

## Files in this bundle

- `M&A Nail Design.html` — entry point, loads everything
- `styles.css` — all visual rules
- `i18n.js` — full FR/RO/EN dictionary
- `data.js` — services, gallery, team, reviews, blog, AI style recs
- `components.jsx` — `LogoMark`, `BackgroundLines`, `HeroVisual`, `NailArtTile`, `HeartIcon`, `Stars`, `SectionHead`, `Toast`, `useT`
- `sections-1.jsx` — `HeroSection`, `ServicesSection`, `GallerySection`, `BookingSection`
- `sections-2.jsx` — `AboutSection`, `InstagramSection`, `ReviewsSection`, `ContactSection`, `GiftSection`, `BlogSection`, `AccountSection`, `SettingsSection`
- `chatbot.jsx` — `ChatBot` (Léa)
- `app.jsx` — top-level composer + routing + header/footer
- `tweaks-panel.jsx` — internal preview tool, ignore for production

## Recommended folder structure (Next.js 14 App Router)

```
app/
  [locale]/
    layout.tsx                  # fonts, header/footer
    page.tsx                    # home
    services/page.tsx
    gallery/page.tsx
    gallery/[id]/page.tsx
    booking/page.tsx
    about/page.tsx
    journal/page.tsx
    journal/[slug]/page.tsx
    contact/page.tsx
    gift/page.tsx
    account/(login|register|dashboard)/page.tsx
    settings/page.tsx
  api/
    chat/route.ts               # Anthropic proxy
    booking/route.ts            # create/cancel
    gift/checkout/route.ts      # Stripe
components/
  ui/                           # shadcn primitives
  brand/                        # LogoMark, BackgroundLines, NailArtTile
  sections/
  chat/
lib/
  i18n.ts                       # next-intl config
  data/services.ts
messages/
  fr.json
  ro.json
  en.json
public/
  photos/                       # real salon photos
```

## Compliance

- **GDPR/CNIL** (France): cookie consent banner, clear privacy policy, data export/delete on account page.
- Only `ma_lang` is strictly necessary in prototype; auth + analytics need consent.
- AI assistant: disclose Claude usage in privacy policy. Server-side only.

## Suggested first prompt for Claude Code

> I'm building the production version of the M&A Nail Design website. Read `handoff/README.md` and the design files in `handoff/`. Set up a Next.js 14 App Router project with TypeScript, Tailwind, shadcn/ui, and next-intl. Recreate the design pixel-perfectly. Start with the layout (header, footer, BackgroundLines), the design tokens, and the homepage. Don't implement booking persistence or the AI route yet — stub them. Show me the homepage first, then we'll iterate.
