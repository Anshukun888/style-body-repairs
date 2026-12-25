# Style Body Repairs site: restructure, right-size, finish (design)

**Intent:** a handover-ready site for a local panel beater that is organised, lighter, and not visually oversized.

**Approaches considered**
1. Keep one inline HTML file, just shrink: least change, but no structure. Rejected.
2. Split into static `css/`, `js/`, `assets/` with no build step (picked): works on any static host, easy for the next person to edit.
3. Move to a framework/bundler (Vite/Astro): overkill for one page, adds tooling the client doesn't need. Rejected.

**Goals**
- Folders: `css/style.css`, `js/main.js`, `js/cars.js`, `assets/images/{hero,services,map,work,quote}/`, `assets/fonts/`, `docs/`.
- Visual size: type scale down ~25-30%; hero scroll track 620vh -> ~380vh (desktop), 520vh -> ~340vh (mobile); scroll-step thresholds unchanged as fractions.
- Weight: hero frames load lazily (already) and only after the poster; drop the Claude preview-only script; keep images as-is unless re-encoding is safe.
- Finish: favicon (SVG), og:image, canonical, privacy page, 404 page, robots.txt, sitemap.xml, README with handover notes (form endpoint, adding before/after jobs, adding review quotes).
- Form: keep SMS/WhatsApp fallback; `SEND_TO` config documented in README.

**Non-goals:** new sections, invented reviews/photos, a backend.
**Left to builder:** exact type values; domain placeholder `https://www.stylebodyrepairs.com.au/` (to confirm with client).
