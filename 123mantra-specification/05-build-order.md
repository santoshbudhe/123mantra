# 05-build-order.md

## Goal

Build the approved 1-2-3 Mantra homepage exactly as shown in the locked desktop and mobile mocks.

**Do not redesign.**
**Do not change layouts.**
**Do not change typography.**
**Do not change colours.**
**Do not invent new sections.**

The approved mocks are the source of truth.

---

# Phase 1 — Project Setup

## Technology

- React
- TypeScript
- Tailwind CSS
- Firebase Hosting

Verify:

- React project compiles successfully.
- Tailwind is configured.
- Firebase Hosting is connected.
- Assets folder exists.

---

# Phase 2 — Asset Integration

Import all assets exactly as defined.

```
src/assets/
```

Branding

- 01-logo-primary.png
- 02-logo-white.png
- 03-favicon.png
- 04-open-graph-image.png

Hero

- 05-hero-mobile.png
- 06-hero-desktop.png

Illustrations

- 07-cta-illustration.png

Concepts

- 08-logo-concepts.png
- 09-colour-palettes.png
- 10-homepage-concepts.png

Icons

- Trust Icons
- Benefit Icons

Portfolio

- Waterproofing
- Homeopathy
- Body Station
- Bearings
- Ram & Co
- Mukramin

Avatars

- Janardhana Rao
- Dr Mallikarjun Rao
- Jacky

---

# Phase 3 — Metadata

Configure

- favicon
- Open Graph image
- SEO title
- SEO description

Use

```
public/favicon.ico
```

and

```
branding/04-open-graph-image.png
```

---

# Phase 4 — Homepage Layout

Build sections in this exact order.

1 Header

2 Hero

3 Trust Strip

4 Why Websites Matter

5 Portfolio

6 Why Businesses Love Working With Us

7 First Step Is Free

8 Here Is What We'll Create For You

9 How It Works

10 Testimonials

11 FAQ

12 Final CTA

13 Footer

Do not change section order.

---

# Phase 5 — Mobile First

Build the mobile homepage first.

Requirements

- Follow approved mobile mock exactly.
- Use approved spacing.
- Use approved typography.
- Use approved imagery.
- Keep scrolling vertical.
- Horizontal carousels only where approved.

Desktop CSS must never affect mobile.

---

# Phase 6 — Desktop

Once mobile is complete:

Implement desktop independently.

Requirements

- Match approved desktop mock.
- Use desktop spacing.
- Maintain premium whitespace.
- Preserve component hierarchy.

Desktop changes must never break mobile.

---

# Phase 7 — Section Build Order

Implement one section completely before moving to the next.

Recommended order

Header

↓

Hero

↓

Trust Strip

↓

Why Websites Matter

↓

Portfolio

↓

Why Businesses Love Working With Us

↓

First Step Is Free

↓

Here Is What We'll Create For You

↓

How It Works

↓

Testimonials

↓

FAQ

↓

Final CTA

↓

Footer

---

# Phase 8 — Component Rules

Every homepage section becomes its own React component.

Examples

```
Header.tsx

HeroSection.tsx

TrustStrip.tsx

PortfolioSection.tsx

BenefitsSection.tsx

Footer.tsx
```

Avoid very large components.

Prefer composition.

---

# Phase 9 — Images

Rules

- Hero images contain no text.
- Hero images contain no buttons.
- Hero images contain no logos.
- Lazy load images below the fold.
- Add descriptive alt text.
- Maintain aspect ratio.
- Never stretch images.

---

# Phase 10 — Icons

Use SVG.

Trust icons

```
icons/trust/
```

Benefits icons

```
icons/benefits/
```

Maintain consistent size and stroke.

---

# Phase 11 — Responsive Testing

Test

360px

390px

414px

768px

1024px

1280px

1440px

Verify

- spacing
- typography
- alignment
- CTA buttons
- portfolio
- footer
- hero
- icons

---

# Phase 12 — Performance

Target

Lighthouse

Performance

90+

Accessibility

90+

SEO

90+

Best Practices

90+

Optimisations

- Lazy loading
- Responsive images
- Optimised PNG/WebP
- Minimise layout shift
- Minimise JavaScript

---

# Phase 13 — Accessibility

Verify

- Keyboard navigation
- Focus rings
- Colour contrast
- Heading hierarchy
- Alt text
- Button labels

---

# Phase 14 — Final QA Checklist

Before marking complete

✅ Desktop matches approved mock

✅ Mobile matches approved mock

✅ Logos correct

✅ Hero images correct

✅ Portfolio images correct

✅ Concept images correct

✅ CTA illustration correct

✅ Icons correct

✅ Footer logo correct

✅ No console errors

✅ No broken image paths

✅ No horizontal scrolling

✅ Responsive layouts correct

✅ Open Graph configured

✅ Favicon configured

---

## Lucide Icons

The trust icons and benefit icons should **not** be loaded from image assets.

Use **Lucide React** for all UI icons.

Install:

```bash
npm install lucide-react
```

Use the closest matching Lucide icons while maintaining the approved visual style.

Suggested mappings:

| Asset | Lucide Icon |
|--------|-------------|
| 11-icon-10-minutes | Clock3 |
| 12-icon-free | Gift |
| 13-icon-no-obligation | Handshake |
| 14-icon-no-sales-pressure | ShieldCheck |
| 15-icon-your-information-safe | Lock |
| 16-icon-clear-direction | Compass |
| 17-icon-fresh-ideas | Lightbulb |
| 18-icon-expert-advice | GraduationCap |
| 19-icon-confidence-before-spending | BadgeCheck |
| 20-icon-save-time | TimerReset |

### Requirements

- Use **Lucide React** icons only.
- Do **not** create custom SVG files for these icons.
- Maintain a consistent stroke width of **2**.
- Use **Tailwind CSS** classes for sizing, colour, and spacing.
- Icons should inherit colours from the design tokens.
- Icons should remain fully scalable and accessible.
- Icons should use `currentColor` so they automatically inherit text colour.

### Default Sizes

| Device | Size |
|---------|------|
| Mobile | 24px |
| Tablet | 24px |
| Desktop | 28px |

### Styling

```tsx
size={24}
strokeWidth={2}
className="text-blue-700"
```

or

```tsx
size={28}
strokeWidth={2}
className="text-yellow-500"
```

### Notes

- Use the nearest Lucide icon if an exact equivalent is unavailable.
- Keep all icons visually consistent throughout the website.
- Do not mix Lucide icons with custom SVG icon sets.
- The only SVG files used in this project should be the company logos if required.

# Final Rule

Priority order

1. Approved mock

2. YAML specification

3. Existing implementation

If any conflict exists,

**the approved mock always wins.**