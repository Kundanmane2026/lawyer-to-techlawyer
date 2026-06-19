# Vidhilikit AI Tech

**Transform a general legal practice into a technology-law career.** A trilingual (English / मराठी / हिन्दी)
learning app covering **10 technology-law verticals**, each with a syllabus, AI-generated study notes, a live
**virtual courtroom**, and a gated exam. Finish all ten to earn a completion certificate.

> A learning tool only — **not legal advice and not a bar-recognised qualification or licence to practise.**

## The 10 verticals
1. Intellectual Property · 2. Data Privacy & Cybersecurity · 3. Commercial Contracts (Tech Transactions) ·
4. Emerging Technology & AI · 5. Tech Antitrust (Competition) · 6. Startup & Venture Capital ·
7. E-Commerce & Media · 8. Fintech · 9. Fashion Law · 10. Aviation Law

## Project structure
```
index.html                 The complete app (single file). Open it to run.
manifest.json              PWA manifest (installable).
privacy-policy.html        Privacy policy (fill in the [INSERT ...] blanks).
icon-*.png                 App icons (incl. maskable) + feature graphic.
backend/
  ai-proxy-function.js     Template backend function that hides your Anthropic API key.
docs/
  BASE44-SETUP.md          How to load this into Base44 and publish to Play Store.
  syllabus-all-verticals.md            Full researched syllabus for all 10 verticals.
  tech-lawyer-specializations-guide.md Detailed reference guide.
```

## Running it
Open `index.html` in any modern browser. Syllabus, skills, exams and the certificate work offline.
The AI features (Notes, Tutor, Courtroom) need an Anthropic API key wired through a backend proxy —
see `docs/BASE44-SETUP.md` and `backend/ai-proxy-function.js`.

## Free public hosting (optional)
Enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root) to get a public HTTPS URL.
That URL also hosts your `privacy-policy.html`, which Google Play requires.

## Tech notes
- Single self-contained `index.html` — no build step.
- Progress saved locally on-device (with in-memory fallback).
- AI: `claude-sonnet-4-6` via the Anthropic Messages API through a server-side proxy.

*Built with assistance from Claude. Verify all legal content against primary sources before relying on it.*
