# DESIGN SYSTEM — SDN 2 PALAPI

Digital School Portal 2.0 | Version 1.0 | Proposed

Parent documents: `docs/PRD.md`, `docs/SITEMAP.md`.
Target: www.sdn2palapi.sch.id. UI language: Bahasa Indonesia.

## 1. Design vision

Modern, Immersive, Interactive. A premium yet welcoming school portal combining editorial typography, generous whitespace, selective bento grids, organic gradients, subtle glass surfaces and authentic school photography. Mouse-reactive effects are decorative enhancements, not navigation requirements. Prioritize information for parents, teachers and pupils over spectacle. Avoid generic dashboard aesthetics, excessive gradients, perpetual animation and oversized empty hero areas.

## 2. Design tokens

Proposed palette; verify against the official school logo before approval. Use semantic CSS variables rather than hard-coded colors inside components.

| Token | Light | Dark (optional P2) |
|---|---|---|
| background | #F8FAF7 | #101B18 |
| surface | #FFFFFF | #182822 |
| surface-muted | #EAF3ED | #20362C |
| foreground | #102A22 | #F1F8F3 |
| muted-foreground | #52655D | #B5C8BE |
| primary | #065F46 | #6EE7B7 |
| primary-foreground | #FFFFFF | #102A22 |
| accent | #D1FAE5 | #234739 |
| decorative-mint | #10B981 | #34D399 |
| decorative-gold | #E4B65C | #E4B65C |
| border | #D9E5DE | #42574D |
| focus | #047857 | #6EE7B7 |
| error | #B91C1C | #FCA5A5 |
| warning-text | #854D0E | #FDE68A |
| success-text | #166534 | #86EFAC |

Mint/gold are decorative by default, not white-text button backgrounds. Test actual foreground/background combinations including gradients and translucent surfaces. Target WCAG 2.2 AA: normal text 4.5:1, large text 3:1, meaningful UI boundaries 3:1. Never convey status by color alone.

## 3. Typography

Plus Jakarta Sans for headings (600–800), Inter for body (400–600), system sans fallback. Load only needed weights with next/font or approved self-hosted files. No decorative scripts for essential reading.

| Role | Size / line-height |
|---|---|
| Hero | clamp(2.25rem, 5vw, 4.5rem) / 1.08 |
| H1 | clamp(2rem, 4vw, 3.5rem) / 1.15 |
| H2 | clamp(1.5rem, 3vw, 2.5rem) / 1.2 |
| H3 | 1.25rem / 1.4 |
| Body | 1rem / 1.65 |
| Article | 1.0625rem / 1.8 |
| Small | .875rem / 1.5 |
| Caption | .8125rem / 1.5 |

Use sentence case in Indonesian; one descriptive H1 per page. Article width 65–75 characters. Support zoom and text wrapping; no truncated essential information.

## 4. Layout and spacing

4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px. Container max 1280px; gutters 16px mobile, 24px tablet, 32px desktop. Section spacing 48px mobile, 72–96px desktop. Grid: 4/8/12 columns conceptually, gap 16–24px. Mobile-first breakpoints: 640, 768, 1024, 1280px. Radius: 8px controls, 12px small cards, 20px standard cards, 28px hero. Use restrained shadows (0 8px 28px rgba(16,42,34,.08)); hover elevation max 4px. No horizontal overflow at 320px. Header about 72px desktop, 64px mobile. Sticky header must not obscure focused elements or anchors.

## 5. Homepage composition

Order follows SITEMAP: header, hero, priority announcement, principal welcome, verified school statistics, quick access, latest news, achievements/agenda, gallery, footer. Hide unavailable sections gracefully. Hero: text and CTA left, authentic school photo right; stacked on mobile. Organic mint gradient and subtle pointer-responsive spotlight behind content. Use real school identity only; mock images must be labeled in development and removed before launch. No fabricated school statistics or slogans represented as official.

## 6. Components

| Component | Visual and behavior |
|---|---|
| Header | Sticky light glass surface, opaque fallback, logo/name, six navigation items |
| Navigation | Accessible dropdown and mobile accordion, active route, Escape and focus return |
| Primary button | Emerald solid, 44px minimum recommended target, hover lift 2px |
| Secondary button | Neutral outline, subtle fill on hover |
| News card | 16:9 image, category, date, title, excerpt; slight image zoom and lift |
| Bento tile | Variable desktop spans, single column mobile; keyboard-accessible links |
| Statistics | Verified value, descriptive label; no counting animation for unverified data |
| Teacher card | Consistent portrait ratio, approved name and role; no sensitive data |
| Announcement | Clearly labeled priority, no ticker or marquee |
| Gallery | Responsive grid, keyboard-accessible lightbox with close and focus return |
| Search | Labeled input, clear button, loading, empty, error and results states |
| Article | Breadcrumb, title, metadata, image, sanitized content, related links |
| Footer | Official contacts, navigation, privacy and social links |
| Feedback | Skeleton, empty state, retry, fallback image, accessible status messages |

Define default, hover, focus-visible, active, disabled, loading and error states as relevant. Focus indicator: 2px solid focus token with 3px offset. No nested interactive elements inside clickable cards. Use Lucide icons consistently, 20–24px, decorative icons aria-hidden; icon-only buttons have accessible names.

## 7. Interactive motion system

Motion should communicate affordance and create delight. Mouse movement must never shift text, navigation hit targets, layout or scrolling. Keep native cursor. No custom cursor replacement, cursor trail, scroll hijacking, autoplay carousels or continuous WebGL background in P0.

| Effect | Trigger | Specification | Priority |
|---|---|---|---|
| Hero spotlight | Pointer moves within hero | Soft radial gradient follows local pointer, opacity 0.12–0.20, radius 240–360px | P1 |
| Hero parallax | Pointer moves within hero | Decorative photo layers translate max 8px; text stays fixed | P1 |
| Card tilt | Pointer moves within selected visual cards | Perspective 900px, rotateX/Y max 3deg; apply to inner visual layer only | P1 |
| Card glow | Pointer moves within selected card | Local radial highlight, clipped inside card | P1 |
| Magnetic button | Pointer approaches optional hero CTA | Inner decorative icon translates max 3px; hitbox and label fixed | P2 |
| Card hover | Hover/focus | Lift 2–4px; image scale max 1.035; no layout shift | P1 |
| Navigation | Hover/focus | Underline or color transition 150ms | P0 |
| Scroll reveal | First viewport entry | Opacity and translateY 12px, 350ms, once; content visible without JS | P1 |
| Mobile menu | Open/close | Fade and translate 8px, 180–240ms | P0 |
| Press feedback | Activation | Scale .98 for decorative control layer, 100ms | P1 |

Timing tokens: fast 120ms, normal 200ms, slow 350ms, reveal 450ms maximum. Ease-out cubic-bezier(.22,1,.36,1); standard cubic-bezier(.2,0,0,1). Pointer smoothing with damped spring or interpolation, no overshoot; return to neutral on pointerleave, pointercancel and window blur. Stagger max 50ms, cap sequence delay at 200ms. No essential information revealed only on hover.

## 8. Pointer interaction implementation contract

Use CSS transitions for simple states; Motion for selected complex effects only. Implement a small client-side wrapper (`PointerGlow`, `TiltCard`, `InteractiveHero`) rather than making entire pages client-rendered. Use element-local pointer coordinates from getBoundingClientRect; cache geometry and refresh on resize/scroll as needed. Clamp normalized coordinates to [-1,1]. Use pointermove with requestAnimationFrame coalescing or Motion values; no React state updates per pointer event. Animate transforms/opacity where possible; spotlight gradients can repaint, so limit area and frequency and profile on real devices. Do not apply will-change permanently to all cards. Decorative overlays have pointer-events:none and aria-hidden=true. Clean up listeners and animation frames on unmount. Do not animate offscreen components. Hydration must not depend on pointer position.

Enable pointer effects only when `(hover: hover) and (pointer: fine)` and no reduced-motion preference; additionally ignore non-mouse pointer events if appropriate. Touch uses static surfaces and tap feedback only. Keyboard users get equivalent visible focus and access to every function. Provide a reduced-motion setting if practical; always honor OS prefers-reduced-motion. Disable parallax, tilt, glow tracking, magnetic motion and scroll reveals for reduced motion. Content remains visible with JS disabled or animation failure.

## 9. Responsive behavior

Desktop: split hero and 12-column bento layout; pointer enhancements on supported devices. Tablet: two-column layouts as space allows; no reliance on hover. Mobile: stacked hero, readable compact navigation, single-column primary cards and two-column small tiles only when labels fit. Images reserve aspect ratio. Test 320, 375, 390, 768, 1024 and 1440px; portrait and landscape. Support 200% text zoom and 400% reflow where applicable.

## 10. Images and content

Use authentic, authorized school photos; do not generate fake photos presented as actual school activities. Optimize images with Next.js Image where suitable; allowlist approved Blogger image hosts and handle unsupported remote images safely. Use responsive sizes, explicit dimensions, lazy loading below fold and prioritized LCP image. No decorative background video by default. Blogger article HTML must be sanitized; style headings, links, tables, lists, blockquotes and embeds within a scoped prose container. Long URLs and tables must wrap or scroll within their own container. Provide captions and meaningful alt text. Respect student photo consent.

## 11. Page templates

- `/`: homepage composition above.
- `/profil` and children: breadcrumb, title, editorial sections, verified facts; staff cards for `/profil/guru`.
- `/informasi`, `/berita`, `/artikel`, `/pengumuman`, `/agenda`, `/prestasi`: category navigation, cards/list, pagination, useful empty states.
- `/post/[id]/[slug]`: single canonical article template subject to legacy URL audit; reading-first layout, no pointer effects on body text.
- `/galeri`, `/galeri/foto`, `/galeri/video`: responsive media grids; no autoplay.
- `/layanan`: configured service tiles only.
- `/kontak`: official contact information and optional lazy-loaded map; no invented data.
- `/cari`: search form and results; privacy, sitemap and 404 use simple editorial layouts.

Preserve the existing six primary menus and the PRD P0/P1/P2 feature scope. Do not add extra routes without approval.

## 12. Suggested implementation organization

`app/globals.css` — semantic tokens, base styles and reduced-motion rules.
`components/ui/` — button, card, badge, input, skeleton.
`components/layout/` — header, navigation, mobile menu, footer.
`components/sections/` — hero, principal welcome, stats, quick links, news, gallery.
`components/motion/` — pointer-glow, tilt-card, reveal, interactive-hero.
`components/blog/` — article card, article content, pagination.
`lib/` — utility and Blogger integration.
Use Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui where useful, Lucide and Motion. Confirm installed stable versions and compatibility before implementation; do not assume version-specific setup commands. Prefer server components by default.

## 13. Performance and accessibility gates

Targets from PRD: mobile Lighthouse performance >=90, accessibility >=95, SEO >=95; LCP <=2.5s, INP <=200ms, CLS <=0.1 (field targets at 75th percentile when data exists). Lighthouse does not prove WCAG compliance. Test production build, throttled mobile, keyboard, reduced-motion, touch and real pointer tracking. No layout shift from hover. Aim for smooth animation on capable desktop; disable costly effects if frame pacing or interaction responsiveness degrades. Avoid animation on all cards simultaneously. No flash effects. Test screen reader labels, contrast, focus order, dropdown and lightbox behavior. Record measured results, not assumed scores.

## 14. Acceptance checklist

- [ ] Approved logo, palette and authentic photography.
- [ ] Consistent tokens, typography, spacing and UI states.
- [ ] Responsive homepage and article template matching sitemap.
- [ ] Hero spotlight and parallax respond smoothly to mouse; reset on exit.
- [ ] Selected cards tilt/glow subtly; text and hit areas stay stable.
- [ ] Touch and keyboard can access every function without hover.
- [ ] Reduced motion disables decorative motion; all content remains visible.
- [ ] No horizontal overflow, severe contrast issue or layout shift.
- [ ] No placeholder school facts, broken links or unapproved services in production.
- [ ] Blogger error/loading/empty states and sanitized article styling tested.
- [ ] Production build and performance checks recorded.

## 15. Instructions for Google Antigravity

Read PRD.md, SITEMAP.md and DESIGN_SYSTEM.md together. Report inconsistencies and propose a component inventory, token implementation, desktop/mobile wireframes and motion prototype plan in Bahasa Indonesia. Prioritize P0 and treat pointer effects as progressive enhancement. Use clearly marked mock content until real school information is approved. Do not alter Blogger, DNS or production hosting. Do not add dependencies or write production code until the implementation plan is approved. Once approved, implement and test a small isolated hero/card motion prototype before rolling out effects across the site.

## 16. Open decisions

School logo and official brand colors are not yet verified; palette and fonts are proposals. Dark mode is optional P2. Actual school photos, statistics, article labels and legacy canonical URLs need validation. No motion or accessibility tests have been run because this is a design specification, not an implemented website. Hosting and API configuration remain separate future phases.
