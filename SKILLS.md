# 11 Trader Skills — Pure Code, No AI Agent

**Runs WITHOUT any AI agent / LLM / Muse.** Every agent below is deterministic rules + indicators in code (price, RSI14, MACD, EMA20/50, volume vs 20-day avg, ATR, support/resistance, breakout/ORB, replay statistics). Same input → same output. No model calls, no credits.

Pipeline: Scanner → News → Entry → Exit → Time Machine → Budget → Risk → Broker (paper) → Alerts → Analyst → Pelosi.

## 1. trader-scanner
Scan universe (up to 50 rotating, Finnhub free 60 calls/min), rank by % move, volume ratio, 20-day breakout, ORB status. Output picks + focus ticker. Big-news ticker added intraday.

## 2. trader-news
Finnhub company/general news first (fast), Yahoo RSS labelled FALLBACK only. Flag catalyst, earnings proximity, SEC EDGAR filings. No sentiment LLM — keyword/price-reaction rules only.

## 3. trader-entry
Entry zone from breakout-retest / support, not just current price. BUY only if breakout + trend + volume + odds align; else WAIT/SKIP.

## 4. trader-exit
Stop fixed **-1%** from entry. Target variable: nearest resistance / measured move / ATR / momentum, Target 1 + stretch + trailing exit. Flag POOR if target <1.5%. Never fixed % profit.

## 5. trader-timemachine
Replay past bars with same entry/stop/target distances. Output win chance % (target-first) vs needed % (breakeven), TOO LOW / CLOSE / GOOD. Hairline green/red lines. Past simulation, not prediction.

## 6. trader-budget
Position size from order value; max planned loss = 1% (e.g. $500 → $5). Native currency, no conversion.

## 7. trader-risk
Guardrails: paper only, stop required, no forced order, pre-market wider-spread caution, no options/margin/short in base setup, daily/week P/L tracking.

## 8. trader-broker
Paper orders only (fake), unlimited on confirmed BUY, journal day/week. Alpaca paper is optional backup; never live, never real money, keys server-side only.

## 9. trader-alerts
P1 urgent (stop/target/big news/holding drop) → chat alert. P2 order placed/closed → Alerts tab. P3 info digest. Badge = unread P1 only. P1/P2/P3 shown in Agents and Alerts.

## 10. trader-analyst
RSI14, MACD/EMA trend, volume, support/resistance, ATR, index regime (13 influences), confidence with ✓/✗ reasons, Investing Pro/WarrenAI cross-check when manually/scheduled supplied (labelled, dated, stale if old). Final BUY/WAIT/SKIP by rules.

## 11. trader-pelosi
Congress periodic transaction disclosures (House PTR), extra signal only, lag up to 45 days labelled. Never a sole buy reason.

## Ask panel
Rule-based FAQ only (keyword matching in code), or disabled. No LLM. Example answers: 1% rule, P1 meaning, paper only, entry/stop/target definitions.

## Schedule concept (cron on your server)
UK 08:00 picks · US pre-market 09:00 UK · every 2 min 08:00–21:00 UK weekdays · daily table refreshed next day · categories history by sector.
