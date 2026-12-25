# Restructure, right-size, finish: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Split the one-file site into a clean static structure, shrink its visual scale and scroll length, and add the missing handover pieces.
**Architecture:** Plain static HTML/CSS/JS, no build step. `index.html` links `css/style.css` and `js/main.js` (classic script, `defer`); `js/cars.js` stays an ES module loaded via `import('./cars.js')` relative to `js/`.
**Tech Stack:** HTML, CSS, vanilla JS. Verification: local `python -m http.server` + headless browser screenshots.
**Spec:** `docs/superpowers/specs/2026-12-25-restructure-design.md`

## Global Constraints
- No build tools or dependencies.
- Every asset path updated; zero 404s in the browser console.
- Copy stays as written; no invented reviews or photos.
- Hero step fractions (`from`, `P`, `CAM`) unchanged; only the track height changes.

## Review Focus
- Hero frame paths `booth-${k}-${i}.webp` built in JS must point to `assets/images/hero/`. Check: no 404 while scrolling the hero.
- `import('./cars.js')` in an external classic script resolves against the script URL (js/). Check: the make dropdown lists makes.
- Map tile paths in `levels` → `assets/images/map/`. Check: the map renders.
- Before/after `shotsBA` paths → `assets/images/work/`. Check: the slider shows photos.
- Fonts in CSS are relative to `css/` → `../assets/fonts/`; preload hrefs are relative to the page. Check: no font 404s.

---

### Task 1: Move files and split index.html
- [ ] Create folders, move images by group (hero: booth-*, services: svc-*, map: map-*, work: job1-*, quote: car-top), fonts, cars.js → js/.
- [ ] Extract all `<style>` blocks, in order, into `css/style.css`; the head `<script>` stays inline; the main `<script>` → `js/main.js` (defer); remove the Claude preview-only module script.
- [ ] Rewrite every path. Verify: serve locally, no 404s, hero/map/form/slider work.

### Task 2: Right-size
- [ ] Type: h2 `clamp(36px,4.8vw,68px)`, h1 `clamp(52px,min(7vw,12svh),112px)`, `.big` `clamp(110px,16vw,240px)`, step h2/svc h3/addr/fcta scaled ~0.75; section padding `clamp(56px,6vw,96px)`.
- [ ] Hero track `.live .track{height:380vh}`, mobile 340vh; `#services` overlap `margin-top:-60vh`.
- [ ] Verify with desktop and mobile screenshots.

### Task 3: Finish for handover
- [ ] `assets/favicon.svg`, og:image (booth-s4), canonical, `privacy.html`, `404.html`, `robots.txt`, `sitemap.xml`, footer privacy link, form privacy note.
- [ ] `README.md`: structure, run locally, deploy, `SEND_TO` setup, adding before/after jobs and review quotes, client to-dos.
- [ ] Verify all pages load.
