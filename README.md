# Trading Dashboard — Portable (Paper Only)

**Version 1.0.0** · [PREREQUISITES.md](PREREQUISITES.md) — every connected service for real-time data (Finnhub, Investing Pro/WarrenAI, Alpaca, Yahoo, SEC, House disclosures), env vars, costs, and what works without each.

Runs anywhere: browser, website hosting, installable PWA on mobile, Capacitor-ready for app stores.

## Run locally
```bash
npm run dev
# open http://localhost:5173
```
No build step, no dependencies. Plain HTML/CSS/JS (chosen over React/Vite for portability; migrate later if needed).

## Deploy website
Upload this folder to any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages.
- GitHub Pages: repo Settings → Pages → Deploy from branch → root.
- Netlify/Vercel/Cloudflare: import repo, no build command, publish directory = `.`

## Mobile app
- PWA: open site on phone → Add to Home Screen (manifest + service worker included).
- Capacitor (app stores):
```bash
npm i @capacitor/core @capacitor/cli
npx cap init "Trading Dashboard" com.example.tradingdashboard --web-dir=.
npx cap add android   # and/or ios (Mac + Xcode for iOS)
npx cap sync && npx cap open android
```

## Features included
Dashboard Table/Cards/Heatmap · Agents (11 biscuit tiles, expand for detail, persistent online) · Time Machine hairline replay lines · 13-point Index Checklist · Categories (AI/Chips/Industrial/Biopharma/EV/Cloud/E-commerce/ETF/Banks/Energy, collapsible table) · Paper Orders (day/week P/L, journal placeholder) · Alerts P1/P2/P3 (also in Agents) · Ask panel (rule-based FAQ, no AI) · refresh stays on same tab · compact responsive UI.

## Trading rules (do not change silently)
- **Paper only. Never real orders. No profit guarantee.**
- Variable profit target (resistance / measured move / ATR / momentum; Target 1, stretch, trailing) — never fixed %.
- Fixed loss: **1% of order value per trade** (e.g. $500 order → $5 max planned loss, stop 1% below entry).
- Native/local currency per ticker, no conversion: US $, VWRP/VUAG £, India ₹.
- Win chance % vs needed % shown together (TOO LOW / CLOSE / GOOD in full version).
- Fastest data first; delayed/mock always labelled. Finnhub news/prices primary in production, Yahoo fallback labelled.
- Schedule concept: UK picks 08:00, US pre-market 09:00 UK, updates every 2 min 08:00–21:00 UK weekdays, scan up to 50 tickers rotating within Finnhub free 60 calls/min, P1-only chat alerts, unlimited paper orders on confirmed BUY, no forced order.
- WarrenAI/Investing Pro: batched, credits used very wisely; no public API — scheduled/manual cross-check only.

## Public vs Admin
- Public link visitors: **read-only**. They can switch tabs, expand/collapse, tick checklist, re-add/show cards — all per-visitor local state (`localStorage`) only. One visitor's action never shows for another. No write permissions, no shared layout/data changes.
- Admin (Gautham): changes made in the source/admin app, then published/synced, reflect for everybody.
- Production admin needs real auth + backend (e.g. Supabase/Firebase/own API) — not included, do not fake it in browser code.

## Data / secrets
- No secrets in this repo. Copy `.env.example` to `.env` on your **server** only.
- `FINNHUB_API_KEY` must be used server-side via a small proxy/API route; never expose in frontend JS.
- Current data is mock/delayed sample (labelled in UI).

## Files
`index.html` · `src/app.js` · `src/styles.css` · `manifest.webmanifest` · `sw.js` · `icon.svg` · `SKILLS.md` · `PREREQUISITES.md` · `.env.example`

## GitHub upload
Repo is git-initialised locally. Upload needs Gautham's GitHub auth:
```bash
gh auth login
gh repo create trading-dashboard-portable --private --source=. --push
# or: git remote add origin https://github.com/gautham119/trading-dashboard-portable.git && git push -u origin main
```

## No AI dependency
Pure code rules/indicators only. No LLM/model calls, no Muse dependency, no credits. See SKILLS.md.
