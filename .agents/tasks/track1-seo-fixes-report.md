# Track 1 SEO Fixes — Final Report

**Date:** 2026-11-29
**Commits:** `1bce4d2` (Track 1 fixes) · `e99d7ac` (phone-number correction B1)
**Review verdict:** ✅ APPROVED — no blockers, all 12 fixes verified

---

## Summary

All 12 Track 1 SEO and technical fixes have been applied, reviewed, and approved. Build and lint passed on both commits (`npm run build → exit 0`, `npm run lint → exit 0`). No unrequested changes were introduced.

---

## Fix Log

| # | Fix | Status | Files Changed | Notes |
|---|-----|--------|---------------|-------|
| 1 | `LocalBusinessSchema.tsx` — changed `@type` from `LocalBusiness` to `MedicalBusiness` | ✅ Applied / Approved | `src/components/LocalBusinessSchema.tsx` | Correct schema type for a healthcare business |
| 2 | `layout.tsx` — removed duplicate manual `<link rel="canonical">` from `<head>` | ✅ Applied / Approved | `src/app/layout.tsx` | Next.js Metadata API already emits the canonical; the manual tag caused duplicates |
| 3 | `LocalBusinessSchema.tsx` — removed fake `aggregateRating` block (hardcoded 4.9/47) | ✅ Applied / Approved | `src/components/LocalBusinessSchema.tsx` | Fabricated ratings violate Google's structured data guidelines |
| 4 | `LocalBusinessSchema.tsx` — corrected `openingHoursSpecification` to 08:00–18:00 Mon–Sun | ✅ Applied / Approved | `src/components/LocalBusinessSchema.tsx` | Now matches the hours shown in the footer |
| 5 | `faq/page.tsx` — added `FAQPage` JSON-LD schema; extracted FAQ data to `src/data/faqs.ts` | ✅ Applied / Approved | `src/app/faq/page.tsx`, `src/data/faqs.ts`, `src/components/FAQSection.tsx` | Shared data file keeps FAQ content in sync between the page schema and the UI component; content is identical to what was previously inlined |
| 6 | `Breadcrumb.tsx` — added `BreadcrumbList` JSON-LD script | ✅ Applied / Approved | `src/components/Breadcrumb.tsx` | Enables Google to show breadcrumb trails in search results |
| 7 | `Hero.tsx` — replaced CSS `background-image` div with `<Image fill priority sizes="100vw">` | ✅ Applied / Approved | `src/components/Hero.tsx` | Next.js `<Image>` with `priority` enables LCP optimisation and proper preloading |
| 8 | `FloatingCTA.tsx` — simplified to `<a href="tel:+16785994557">`, show delay ≤ 1 s | ✅ Applied / Approved | `src/components/FloatingCTA.tsx` | Direct `<a href="tel:>` is more crawlable and accessible; `setTimeout` set to 1000 ms |
| 9 | `Navbar.tsx` — added persistent `<a href="tel:+16785994557">` phone link in mobile header | ✅ Applied / Approved | `src/components/Navbar.tsx` | Phone icon appears next to the hamburger on mobile so visitors can call with one tap; number corrected to `+16785994557` in follow-up commit `e99d7ac` |
| 10 | `HomepageVisualStory.tsx` — added `sizes` prop to second fill `<Image>` | ✅ Applied / Approved | `src/components/HomepageVisualStory.tsx` | `sizes="(max-width: 768px) 100vw, 50vw"` prevents the browser downloading an oversized image on mobile |
| 11 | `sitemap.ts` — replaced `new Date()` with fixed `LAST_MODIFIED` constant (`2026-09-09`) | ✅ Applied / Approved | `src/app/sitemap.ts` | Dynamic `new Date()` caused the sitemap to show a new `lastmod` on every deploy, which confuses crawlers |
| 12 | `src/app/loading.tsx` — created route-level loading skeleton | ✅ Applied / Approved | `src/app/loading.tsx` | Next.js uses this file automatically to show a spinner while page data loads, improving perceived performance |

---

## Files Changed

### Commit `1bce4d2` — `feat: apply Track 1 SEO and technical fixes`

| File | Change |
|------|--------|
| `src/components/LocalBusinessSchema.tsx` | Fixes 1, 3, 4 |
| `src/app/layout.tsx` | Fix 2 |
| `src/app/faq/page.tsx` | Fix 5 |
| `src/data/faqs.ts` | Fix 5 (new file — shared FAQ data) |
| `src/components/FAQSection.tsx` | Fix 5 (now imports from `src/data/faqs.ts`) |
| `src/components/Breadcrumb.tsx` | Fix 6 |
| `src/components/Hero.tsx` | Fix 7 |
| `src/components/FloatingCTA.tsx` | Fix 8 |
| `src/components/Navbar.tsx` | Fix 9 |
| `src/components/HomepageVisualStory.tsx` | Fix 10 |
| `src/app/sitemap.ts` | Fix 11 |
| `src/app/loading.tsx` | Fix 12 (new file) |
| `.agents/tasks/seo-audit-2026-09-09.md` | Audit document (agent artefact, not production code) |

### Commit `e99d7ac` — `fix: correct mobile call button phone number in Navbar (B1)`

| File | Change |
|------|--------|
| `src/components/Navbar.tsx` | Corrected `href` from `tel:+16785994555` to `tel:+16785994557`; all 14 phone references in the codebase now use the same number |

---

## Build & Lint Verification

| Commit | `npm run build` | `npm run lint` |
|--------|----------------|----------------|
| `1bce4d2` | ✅ exit 0 (16 static pages) | ✅ exit 0 |
| `e99d7ac` | ✅ exit 0 (16 static routes, no TS errors) | ✅ exit 0 |

---

## Review Notes

- **No blockers.** All 12 required changes are present and correct.
- The `src/data/faqs.ts` extraction (Fix 5) is a necessary refactor to share FAQ data between `FAQSection.tsx` and `faq/page.tsx`. The content is identical to what was previously inlined — no FAQ entries were added or removed.
- No unrequested behaviour was introduced in either commit.
