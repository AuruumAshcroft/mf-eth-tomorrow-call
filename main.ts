import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one short ETH forecast for tomorrow — a clear price call,
// a causal thesis, and a precise checkable invalidation level.
// Live prices at build time (CoinGecko, 6 Dec 01:13 UTC): ETH $1,330.95
// (-4.59% / 24h), BTC $42,942 (-3.49%), SOL $57.36 (+2.81%). ETH is the
// weakest major while SOL bounces; the breakdown under $1,330 after
// BTC's $42k wick flushed leverage is the mechanism.
const ENTRY =
  "Ethereum: $1,280 by 21:00 WIB, 7 Dec 2026. ETH is the weakest major, down 4.6% in 24h while SOL bounced 2.8%, and the breakdown under $1,330 after BTC's $42k wick flushed leverage leaves no bid until ~$1,280 support. Thin weekend liquidity lets sellers press ETH toward that support while BTC keeps slipping. Invalid on a daily close above $1,400.";

// Gate guard: the sealed scorer requires 1–600 UTF-8 chars.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600 || ENTRY.includes("\n")) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outDir}/entry.txt`);
