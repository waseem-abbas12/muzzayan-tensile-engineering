# MTE state (read this instead of re-discovering anything)

Site: https://www.muzzayantensileengineering.com · Vercel · repo waseem-abbas12/muzzayan-tensile-engineering
Owner: Waseem Abbas (replies in Roman Urdu, never Hindi script). Engineer: Engr. Shaukat Rauf.
Facts (only these): phone 0302 4001063 · open 24h · Lahore workshop House 10, St 1, Muhallah Salman Park, Ashiana Road, Bank Stop, Ferozepur Road · Islamabad workshop G-12/4 near Suzuki Stop · international grade PVC fabric (waterproof, heat proof) · structural warranty up to 15 years · free site survey + written quotation.
Hard rules: no prices · no invented projects/reviews/facts · no "#1"/guarantee · no other brands/phones · never mention any other website of the owner · Google spam policies (no doorway/templated area pages, no generic "X vs Y", no link buying/exchanges/automation).

## IDs
CrakSEO IndexNow key 211816ff723fa10925631ef00b76aa39 (file in public/; enables free notify_search_engines_free from cloud) · GBP id 8322198241015553910 · GA4 G-J5XYKDX90C (default in src/analytics.ts) · Clarity: not set yet (VITE_CLARITY_ID) · IndexNow key 434c1e87625a9d3d3cc82a60c7515324 · Pinterest business account (muzzayantensileengineering@gmail.com) created 2026-12-05, website claimed.
Search Console + GA4 on waseem000094@gmail.com. GSC request-indexing quota ~10/day shared.

## Code map
Routes/meta: src/seo/routes.ts (withSerpPhone adds phone to title/description) · articles: src/seo/articles.ts (3.7k lines — never read whole; grep the slug, patch with python) · city data: src/data/siteData.ts · pages: src/pages/*.tsx · CTA: src/components/CallCtaBand.tsx, MobileBottomBar.tsx.
Build: npm ci && npx tsc --noEmit (3 known siteData errors) && npm run build (ends with SEO guard: title ≤65, desc 70–160, no prices/phones/brands). Fix text, never the guard.
Tools live: /car-parking-shed-size-calculator.

## Workflow
Branch → commit (git -c user.name="Waseem Abbas" -c user.email="waseem-abbas12@users.noreply.github.com") → PR via gh api → wait Vercel status success → squash merge (standing approval). Log every new/refreshed URL in seo/log.md.

## Token rules (every run)
- Read only: this file, the task file, the top 15 open items of seo/queue.md, the last 10 lines of seo/log.md.
- Never print or read whole big files; use grep -n and sed -n ranges; edit with python/str-replace.
- No narration; final message ≤8 lines Roman Urdu.

## Status (update when it changes)
- 2026-12-24 weekly (GSC 25 Nov-22 Dec vs 28 Oct-24 Nov, page-level totals): clicks 40 (prev 3), impressions 3,047 (prev 59), avg position 9.5 (prev 5.3; prev window was home page only, not comparable). Top quick wins: 'car parking shades price in pakistan' (44 impr, pos 10.9, 1 click; ranking page /car-parking-shade-price), 'motorcycle parking shed' (4 impr, pos 9, 1 click), '5 seater car parking size in feet' (1 impr, pos 7). Competitor (aiksow.pk price page, checked 2026-12-24): ~900 words, ~15 photos, one named client project, one review, no FAQ, no size figures, shows prices; it wins on visible prices and project proof. Query data is capped at 50 rows; most impressions are 'X near me' nonsense queries, not targets. Queue items added: 3.
- 2026-12-23 weekly (GSC 24 Nov-21 Dec vs 27 Oct-23 Nov, page-level totals): clicks 37 (prev 3), impressions 2,869 (prev 58), avg position 9.6 (prev 5.2; prev window was home page only). Top quick wins: 'car parking shades price in pakistan' (44 impr, pos 10.9, 1 click), 'car parking shade' (25 impr, pos 11.2, 0 clicks), 'motorcycle parking shed' (4 impr, pos 9, 1 click). Queue items added: 3.
- 2026-12-22 weekly (GSC 23 Nov-20 Dec vs 26 Oct-22 Nov, page-level totals): clicks 36 (prev 5), impressions 2,665 (prev 58), avg position 9.8 (prev 5.2, prev window was home page only, not comparable). Top quick wins: 'car parking shades price in pakistan' (44 impr, pos 10.9, 1 click), 'motorcycle parking shed' (4 impr, pos 9, 1 click), 'cold storage shed' (1 impr, pos 4). Most query rows are 'X near me' with random adjectives (1 impr each), not SEO targets. Queue items added: 4.
- 2026-12-21 weekly (GSC 22 Nov-19 Dec vs 25 Oct-21 Nov, page-level totals): clicks 34 (prev 5), impressions 2,506 (prev 50), avg position 10.0 (prev 5.7; prev window was home page only). Top quick wins: 'car parking shades price in pakistan' (43 impr, pos 11, 1 click), 'cantilever car parking shade' (6 impr, pos 14.2, 0 clicks), 'motorcycle parking shed' (4 impr, pos 9, 1 click). Queue items added: 2.
- 2026-12-20 weekly (GSC 21 Nov-18 Dec vs 24 Oct-20 Nov, page-level totals): clicks 32 (prev 5), impressions 2,217 (prev 45), avg position 10.5 (prev 5.6; prev window was home page only). Top quick wins: 'car parking shade' (23 impr, pos 10.8, 0 clicks), 'cantilever car parking shade' (6 impr, pos 14.2), 'motorcycle parking shed' (4 impr, pos 9, 1 click). Queue items added: 2.
- 2026-12-19 weekly (GSC 20 Nov-17 Dec vs 23 Oct-19 Nov, page level, fresh pull): clicks 30 (prev 5), impressions 2,096 (prev 43), avg position 10.7 (prev 5.7; prev window was home page only). Top quick wins: 'car parking shades price in pakistan' (34 impr, pos 10.9, 0 clicks), 'car parking shade' (23 impr, pos 10.8, 0 clicks), 'car porch design in pakistan' (4 impr, pos 7.5). Competitor (vectorsnscalars.com car-parking-shade page, checked 2026-12-19): example price (Rs 1,350/sq ft), size/layout table, 9 FAQs; no reviews or project photos. Queue items added: 3.
- 2026-12-13 weekly (GSC 14 Nov-11 Dec vs 17 Oct-13 Nov): clicks 13 (prev 5), impressions 1,124 (prev 27), avg position 11.7 (prev 4.3, tiny base). Top quick wins: 'car parking shade' (20 impr, pos 10.9), 'car parking shades price in pakistan' (26 impr, pos 11.6), 'car porch shade' (6 impr, pos 6.2). Competitor aiksow.pk: real project photos at scale, no FAQ or size tables.
- 2026-12-05 live check: not in top 10 for 8 tracked Lahore/Islamabad keywords; GSC avg position ~15.9. Referring domains: 0 (main gap). Plan: citations, profiles, reviews, earned links (calculator).
- Off-page tracker: seo/OFFPAGE.md (statuses NEEDS WASEEM = owner action).

## GSC analysis 2026-12-08 (28 days to 12-07)
- MTE: 8 clicks / 631 impr. Pages at pos 7-11 with ~0 CTR: home (100 impr), /blog/car-parking-shade-designs-pakistan (95), /pvc-fabric-shades (74, pos 16), /blog/car-porch-shade-designs (54). Query demand: "car parking shade" (20 impr, pos 10.9), "car parking shades price in pakistan" (18, pos 13.8 -> /car-parking-shade-price), cantilever/car porch/car shade design terms.
- Diagnosis: page-1 edge + weak snippets (CTR 1-3%) + 0 backlinks. Fix order: CTR titles/descriptions, then links/reviews. No prices (answer "what decides cost" instead).
- Done 12-08: MTE 2 design-guide titles shortened/benefit-led.
- Next: /pvc-fabric-shades (pos 16) add section; /car-parking-shades-islamabad (pos 19); price page answer-first lead. Re-check 7 days after Dec core update ends.
