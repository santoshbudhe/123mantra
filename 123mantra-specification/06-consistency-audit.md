# 06-consistency-audit.md

## Purpose

Use this file to verify that the 1-2-3 Mantra website matches the approved locked mocks and project YAMLs.

This is not a redesign checklist.

This is a consistency checklist.

---

# 1. Global Rules

Verify:

- The desktop homepage matches the locked desktop mock.
- The mobile homepage matches the locked mobile mock.
- No new sections were added.
- No approved sections were removed.
- No major layout changes were introduced.
- Typography follows the approved visual style.
- Colours follow the approved palette.
- Spacing feels consistent with the mocks.
- Assets are used from the approved folder paths.

---

# 2. Branding

Verify:

- `01-logo-primary.png` is used in the header.
- `02-logo-white.png` is used in the footer.
- Logo proportions are not distorted.
- Logo is not stretched.
- Logo background remains transparent.
- Favicon is configured correctly.
- Open Graph image is configured correctly.

---

# 3. Header

Verify:

- Header matches mobile mock on mobile.
- Header matches desktop mock on desktop.
- Navigation labels are correct.
- CTA button text is correct.
- Logo alignment is correct.
- Header spacing is correct.
- Mobile menu does not break layout.

---

# 4. Hero Section

Verify:

- Hero headline is rendered as React text.
- Hero subtitle is rendered as React text.
- CTA buttons are rendered as React buttons/links.
- Hero image has no baked text.
- Hero image has no baked buttons.
- Hero image has no baked logo.
- Mobile uses `05-hero-mobile.png`.
- Desktop uses `06-hero-desktop.png`.
- Hero image does not stretch or blur.

---

# 5. Trust Strip

Verify:

- All trust items are present.
- Icons are consistent.
- Text is readable.
- Mobile layout matches mock.
- Desktop layout matches mock.

Trust items:

- 10–15 minutes
- Free
- No obligation
- No sales pressure
- Your information is safe

---

# 6. Portfolio Section

Verify:

- Portfolio cards use approved images.
- Card titles are correct.
- Mobile card layout matches mock.
- Desktop card layout matches mock.
- Images are not stretched.
- Cards have consistent spacing.

Approved portfolio assets:

- `21-project-waterproofing.png`
- `22-project-homeopathy.png`
- `23-project-body-station.png`
- `24-project-bearing-and-bearings.png`
- `25-project-ram-and-co.png`
- `26-project-mukramin.png`

---

# 7. Benefits Section

Verify heading:

`Why businesses love working with us`

Verify benefits:

- Clear direction
- Fresh ideas
- Expert advice
- Confidence before spending
- Save time

Verify:

- Icons are consistent.
- Layout matches mock.
- Section appears in correct position.

---

# 8. First Step Is Free Section

Verify:

- Heading is correct.
- Text is clear.
- Checklist items are present.
- Section matches approved mock.
- Section appears before What We Create.

---

# 9. What We Create Section

Verify heading:

`Here is what we will create for you`

Verify assets:

- `08-logo-concepts.png`
- `09-colour-palettes.png`
- `10-homepage-concepts.png`

Verify:

- Section appears below First Step Is Free.
- Section appears above Benefits if matching latest mobile mock.
- Cards are readable.
- Images are not distorted.

---

# 10. How It Works

Verify steps:

1. We understand your business
2. We create website ideas
3. You decide what to build

Verify:

- Step layout matches mock.
- Number styling matches brand.
- Mobile spacing is correct.

---

# 11. Testimonials

Verify:

- Testimonials are visible.
- Avatar images load correctly.
- Text is readable.
- Mobile layout matches mock.
- Desktop layout matches mock.

Approved avatars:

- `26-avatar-janardhana-rao.png`
- `27-avatar-dr-mallikarjun-rao.png`
- `28-avatar-jacky.png`

---

# 12. FAQ

Verify:

- FAQ section is present.
- Accordion works.
- Questions are readable.
- Answers open/close correctly.
- Keyboard interaction works.

---

# 13. Final CTA

Verify:

- CTA section uses `07-cta-illustration.png`.
- CTA heading is correct.
- CTA button is visible.
- Illustration is not distorted.
- Mobile layout matches mock.
- Desktop layout matches mock.

---

# 14. Footer

Verify:

- Footer uses `02-logo-white.png`.
- Footer background is dark.
- Tagline is present:

`Attract • Build trust • Get contacted • Win customers`

Verify:

- Footer links work.
- Logo is visible.
- Spacing matches mock.

---

# 15. Responsive QA

Test these widths:

- 360px
- 390px
- 414px
- 768px
- 1024px
- 1280px
- 1440px

Verify:

- No horizontal overflow.
- No clipped text.
- No broken cards.
- CTAs remain visible.
- Images retain aspect ratio.
- Section order remains correct.

---

# 16. Performance QA

Verify:

- Images below the fold lazy-load.
- Hero image loads quickly.
- No unnecessary animation.
- No large unused libraries.
- No layout shift.
- Lighthouse Performance is 90+.

---

# 17. Accessibility QA

Verify:

- Buttons have accessible labels.
- Images have alt text.
- Decorative images use empty alt text.
- Keyboard navigation works.
- Focus states are visible.
- Heading order is logical.
- Colour contrast is readable.

---

# 18. Final Approval

The build is approved only when:

- Desktop matches approved mock.
- Mobile matches approved mock.
- Assets load correctly.
- No console errors.
- No broken paths.
- No layout overflow.
- SEO metadata is present.
- Favicon works.
- Open Graph image is set.

---

# Final Rule

If there is any conflict between the mock, YAML, and implementation:

**The approved mock wins.**