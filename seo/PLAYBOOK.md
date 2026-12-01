# MTE SEO daily playbook (read this, not the whole repo)

Site: https://www.muzzayantensileengineering.com  Repo: waseem-abbas12/muzzayan-tensile-engineering (Vite+React, prerendered)
Business facts (only these; never invent): Muzzayan Tensile Engineering (MTE). Do not mention TSP Tensile (separate site, separate content). Owner/engineer Engr. Shaukat Rauf.
Workshops: House 10, Street No. 1, Salman Park, Ashiana Road, Bank Stop, Ferozepur Road, Lahore; G-12/4, near Suzuki Stop, Islamabad. Works across Pakistan.
Phone/WhatsApp 0302 4001063. Open 24 hours. International PVC/PVDF fabric, heat proof, waterproof, designed for up to 20 years. Free site survey. Structural warranty up to 15 years (confirmed by owner). Engr. Shaukat Rauf bio (18+ years; Haif Trading & Contracting Riyadh, SAJCO, Sarwar & Company, FWO, Descon) confirmed by owner.
HARD RULES: no prices anywhere; no invented projects, numbers, clients or reviews; no keyword stuffing; plain, human English (Roman Urdu FAQs ok); every page links to 2-4 related pages.

## Where things live
- Blog articles: src/seo/articles.ts (append TopicDef objects; copy the shape of 'blog-warehouse'). Add the link to the blog index list in src/seo/topics.ts (key 'blog').
- Extra sections/FAQs on existing pages: src/seo/guides.ts (GUIDES[path].sections / faqs).
- Routes/sitemap/schema are automatic from those files.

## Daily run (4 items)
1. Take the first 4 unchecked lines of seo/queue.md (skip items whose notes say "confirm" unless confirmed).
2. Write each (article 700-1100 words; section 150-300 words; FAQs 2-3 lines each). Unique angle, local detail, no copying other pages.
3. Run: npm ci (once) && npx tsc --noEmit -p . (ignore existing siteData.ts errors) && npm run build. Fix errors.
4. Branch seo/YYYY-MM-DD, commit, push (git -c push.negotiate=true), open PR with gh, wait for Vercel status success, squash-merge.
5. Mark queue lines [x] with date + URL; add 1 line to seo/log.md. Commit those in the same PR.
6. If the queue has < 10 open items, append 10 new ones based on seo/keywords.md gaps and Search Console notes in seo/log.md.
Token rules: don't read files you don't need; no web browsing unless a fact must be checked; keep replies to a 3-line summary.

## Google listing photos (separate daily task, on Waseem's PC)
Photos: C:\Users\HP\Pictures\MTE-Project-Photos\all (280 unique project photos). Up to 5 vetted photos per day are uploaded to the GBP; progress is tracked in uploaded.txt in the same folder.


## SEO guard (automatic)
`npm run build` ends with scripts/seo-guard.mjs. It fails the build on: title > 65 chars, description outside 70–160, any price, any phone other than 0302 4001063, '#1'/'best in Pakistan'/'guarantee', fabric brand names, or any mention of TSP Tensile. If it fails, fix the text and rebuild — never weaken the guard.
