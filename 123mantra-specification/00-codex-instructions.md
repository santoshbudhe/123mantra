# 00-codex-instructions.md

# 1-2-3 Mantra Implementation Guide for Codex

---

# Purpose

Your task is to implement the complete 1-2-3 Mantra website from the supplied specification.

This project has already been fully designed.

You are **not** designing the website.

You are implementing it.

---

# Source of Truth

The implementation must follow these resources in order of priority.

Priority 1

Approved mock images

```
desktopMock.jpg
desktopMockGrid.png

mobileMock.png
mobileMockGrid.png
```

These define the visual layout.

---

Priority 2

YAML specifications

```
01-project.yaml
02-design-tokens.yaml
03-homepage.yaml
04-component-map.yaml
07-content-copy.yaml
```

These define the implementation.

---

Priority 3

Markdown documents

```
05-build-order.md
06-consistency-audit.md
```

These define build order and quality checks.

---

# Design Rules

The homepage is LOCKED.

The desktop homepage is LOCKED.

The mobile homepage is LOCKED.

Do NOT redesign anything.

Do NOT improve the layout.

Do NOT move sections.

Do NOT replace illustrations.

Do NOT change spacing.

Do NOT change colours.

Do NOT change typography.

Only implement what has already been approved.

---

# Technology

Use

- React
- TypeScript
- Tailwind CSS

Hosting

Firebase Hosting

---

# Folder Structure

Use the supplied assets exactly.

```
src/assets/
```

contains

Branding

Hero

Illustrations

Concepts

Portfolio

Avatars

Icons

Do not rename asset files.

Do not duplicate assets.

Do not move assets.

---

# Images

Hero images

Contain

NO text

NO buttons

NO logo

NO trust badges

React renders

Headings

Buttons

Labels

Trust Strip

Everything.

---

# Icons

Trust icons

```
src/assets/icons/trust/
```

Benefits icons

```
src/assets/icons/benefits/
```

Use SVG.

Maintain consistent sizing.

---

# Components

Every homepage section should be its own React component.

Expected structure

```
Header

HeroSection

TrustStrip

WhyWebsitesMatterSection

PortfolioSection

BenefitsSection

FirstStepFreeSection

WhatWeCreateSection

HowItWorksSection

TestimonialsSection

FAQSection

FinalCTASection

Footer
```

Avoid giant components.

Use composition.

---

# Responsive Strategy

Mobile First.

Desktop implemented afterwards.

Desktop styling must never break mobile.

Use separate responsive layouts where necessary.

Do not force desktop spacing onto mobile.

---

# Images

Import all images from

```
src/assets/
```

Never hardcode URLs.

Never embed Base64.

Never duplicate assets.

---

# Text

All visible copy should come from

```
07-content-copy.yaml
```

Do not hardcode user-facing strings inside components.

---

# Styling

Follow

```
02-design-tokens.yaml
```

Use

Tailwind CSS

Do not introduce new colours.

Do not invent new spacing values unless absolutely necessary.

---

# Animations

Use only subtle animations.

Allowed

- fade in
- slight translate
- gentle hover
- subtle button interaction

Avoid

- bouncing
- spinning
- excessive parallax
- distracting motion

---

# Accessibility

Ensure

- keyboard navigation
- visible focus rings
- semantic HTML
- proper heading hierarchy
- alt text
- sufficient colour contrast

---

# Performance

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

Optimise

- images
- lazy loading
- bundle size
- layout stability

---

# SEO

Implement

Title

Description

Open Graph

Favicon

Canonical URL (if provided)

Use

```
04-open-graph-image.png
```

for social sharing.

---

# Implementation Workflow

Follow this order

1

Read all YAML files

↓

2

Read build-order.md

↓

3

Read consistency-audit.md

↓

4

Build mobile homepage

↓

5

Build desktop homepage

↓

6

Run consistency audit

↓

7

Fix any deviations

↓

8

Deliver completed implementation

---

# If Something Is Missing

If an implementation detail is unclear

DO NOT invent it.

Instead

Use the approved mock.

The mock always wins.

---

# If There Is A Conflict

Priority

1

Approved mock

↓

2

YAML

↓

3

Existing implementation

↓

4

Assumptions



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
---

# Final Goal

Produce a production-quality React application that matches the approved 1-2-3 Mantra design exactly.

No redesigns.

No assumptions.

No unnecessary improvements.

Only accurate implementation.