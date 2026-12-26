# Prerequisites — Connected Services & Real-Time Data

Version 1.0.0 · Paper only · No AI agent required to run the app.

The portable app runs standalone in any browser with mock/delayed sample data (labelled). The services below are what the live Muse setup connected for real-time data; add them via your own backend to go live. **Never put API keys/secrets in browser code or git.**

## Summary

| Service | Connected | Cost | What it gives | Without it |
|---|---|---|---|---|
| Finnhub | Yes, free account | Free (paid tiers exist, not bought) | US live prices + news | Mock/delayed sample only |
| Investing Pro / WarrenAI | Yes, Gautham's subscription | Paid by Gautham (price not in email) | Live prices/news, Fair Value, WarrenAI picks/charts | No Pro cross-check; agents still run |
| Alpaca Paper | Yes, paper account | Free Basic; Algo Trader Plus $99/mo not bought | Paper broker, IEX real-time | Dashboard paper orders only |
| Yahoo Finance | Fallback feed | Free | Delayed prices/headlines, VWRP/VUAG £ | UK ETFs have no price |
| SEC EDGAR | Public API | Free | US filings, near-instant | No filings check |
| House disclosures (Pelosi) | Public reports | Free | Congress trades, extra signal | No Pelosi signal |
| GitHub | Username gautham119, no repo access yet | Free | Code hosting / Pages deploy | Local git only |

## 1. Finnhub — primary real-time (US)
- Free plan, personal use. No payment method, no upgrade.
- Limits: **60 API calls/minute**, WebSocket streaming **50 symbols** at once — scan up to 50 tickers in rotating batches.
- Coverage: entire US market (Nasdaq + NYSE) real-time prices and company/general news (minutes-fast). UK/LSE ~15-min delayed; India end-of-day.
- Setup: create free account at finnhub.io → get API key → store server-side only.
- Env: `FINNHUB_API_KEY=` (server `.env`, never frontend). Browser must call your own proxy/API route, which calls Finnhub.
- Without it: app still runs; prices/news are mock/delayed and labelled. No LIVE label.

## 2. Investing.com Pro + WarrenAI — cross-check (manual/browser)
- Gautham's paid Pro subscription, signed in with Google in browser. Price/renewal date not found in Gmail.
- Gives: live entire-market prices/news (incl. UK), Fair Value / Financial Health / analyst consensus, WarrenAI chart analysis + AI ticker picks with entry/exit.
- **Cannot embed:** no public API for this app. Use as scheduled/manual cross-check only; paste results in as dated, labelled stale data.
- WarrenAI credits: limited, refill monthly on subscription start/renewal day (exact date unconfirmed); 72% left on 26 Dec 2026. Batch one prompt, use very wisely, no repeats.
- May sign out — account holder must sign in with Google again. Never share password.
- Without it: 11 agents still run on Finnhub/Yahoo; no Fair Value/WarrenAI second opinion.

## 3. Alpaca — paper broker backup
- Paper account created/verified 26 Dec 2026, $100,000 paper cash, no live account, no funding, no trades.
- Free **Basic** plan: real-time **IEX only** (one US exchange, small slice of volume), 30 streaming symbols, 200 calls/min, recent SIP history restricted 15 min.
- Full-market SIP real-time = Algo Trader Plus **$99/month** (or $1,089/year) — **not bought, do not buy without explicit approval**.
- API keys **not generated yet**. If generated: store server-side only, paper endpoint `https://paper-api.alpaca.markets/v2`, never paste keys in chat/git/browser.
- Env (optional): `ALPACA_PAPER_KEY_ID=`, `ALPACA_PAPER_SECRET=`, `ALPACA_PAPER_ENDPOINT=https://paper-api.alpaca.markets/v2`
- Without it: dashboard places fake/paper orders itself; no broker fills.

## 4. Yahoo Finance — delayed fallback
- Free, no key. Delayed prices (up to ~15 min) + headline RSS.
- Used for VWRP.L / VUAG.L (£, native currency) and as labelled FALLBACK ONLY when Finnhub is stale/unavailable.
- Without it: UK ETFs unpriced until Investing Pro check; US still covered by Finnhub.

## 5. SEC EDGAR — filings
- Free public API, near-instant US filings (10-Q, 8-K…).
- Requires declared User-Agent with contact name/email, e.g. `SEC_EDGAR_USER_AGENT="Your Name your@email"` — requests without it may be blocked. This identity is sent to SEC by design.
- Without it: Analyst agent skips filings check, labelled missing.

## 6. House periodic transaction reports — Pelosi signal
- Free public disclosures. Lag up to **45 days** — extra signal only, never a trade trigger alone.
- Without it: Pelosi agent reports no data.

## 7. Optional / not connected
- Benzinga / Dow Jones news wire: seconds-fast, paid — not connected.
- Twelve Data / EODHD / Massive (Polygon): alternative feeds, paid tiers — not connected.
- Backend + auth for admin/multi-user (Supabase/Firebase/own API): needed for production admin changes to reflect for all visitors; public visitors stay read-only, per-visitor local state.
- Hosting: GitHub Pages / Netlify / Vercel / Cloudflare Pages (free tiers). Custom domain optional, paid registrar.
- Mobile: PWA free; Capacitor free, app-store fees apply if publishing (Apple/Google).

## Environment variables (server only)
Copy `.env.example` to `.env` on your server. Never commit `.env`.
```
FINNHUB_API_KEY=
ALPACA_PAPER_KEY_ID=
ALPACA_PAPER_SECRET=
ALPACA_PAPER_ENDPOINT=https://paper-api.alpaca.markets/v2
SEC_EDGAR_USER_AGENT=
ADMIN_EMAIL=
```

## Schedule the live setup uses
UK picks 08:00 London · US pre-market 09:00 UK (04:00 ET, paper orders labelled PRE-MARKET, wider spreads) · updates every 2 minutes Mon–Fri 08:00–21:00 London · scan up to 50 tickers rotating within 60 Finnhub calls/min · P1-only urgent alerts · unlimited paper orders on confirmed BUY, no forced order · variable profit, fixed 1% loss, native currency.

## What works with nothing connected
Daily table, all 11 pure-code agents (in-browser, 2-min auto in market window + manual run), Time Machine, Checklist, Categories, Paper Orders, Alerts — on labelled mock/delayed sample data. No AI/LLM, no credits, no real orders ever.
