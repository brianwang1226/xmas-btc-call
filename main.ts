import { writeFileSync, mkdirSync } from "node:fs";
// Christmas Day Bitcoin Call — BTC outlook with a price call, range and confidence. Gate 1-800 chars (competition.yaml). Prices grounded live via CoinGecko 2026-12-07 ~11:55 CST: spot $47,167 (+7.0% 24h), 30d ago $75,776, 30d low $43,042, 7d ago $59,552.
const entry = "Bitcoin is $47,167 after a month that broke the bulls: $75,776 thirty days ago, a $43,042 low, -21% in a week — then +7% in a single day. The flush looks spent: leverage is out, forced sellers have sold, and buyers stepped in hard at $43,000. Into Christmas, two drivers matter: tax-loss selling is nearly done, and thin holiday liquidity caps big moves either way. Call: $48,000 on Christmas Day, range $44,000–$52,000, confidence 40%.";
if ([...entry].length < 1 || [...entry].length > 800) throw new Error(`entry is ${[...entry].length} chars, must be 1-800`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
