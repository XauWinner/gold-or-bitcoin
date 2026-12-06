// Gold or Bitcoin: One Line, One Year Out — entry program.
// Winner of the selection machine: 34 candidates (18 gold / 16 Bitcoin)
// -> length filter (cap 140) -> rubric top 5 -> 12 blind duels.
// Winner 5-0, runner-up B15 3-3, G3 3-2, G8 1-3, G1 0-4.
// Rubric top 5: G10 89, G1 88, G3 88, G8 88, B15 86.
// Duel detail (12 blind duels, judged on the brief's criteria in order):
// 1 A>G1, 2 A>G3, 3 A>G8, 4 A>B15, 5 G3>G1, 6 G8>G1, 7 B15>G1,
// 8 G3>G8, 9 B15>G3, 10 B15>G8, 11 rematch A>B15, 12 rematch G3>B15.
// Why A wins: three verified numbers, symmetric crash behaviour on both
// sides, imperative close on the strongest beat. B15's "already had its
// crisis" is elegant but shaky — gold already HAD its crisis (-32% from
// January) and the buyers stayed, which is exactly A's point.
// Final line: 137 characters (code points), 137 bytes, one line.
// Pick: GOLD. Concrete verified numbers (all 6 Dec 2026, live sources):
// - Bitcoin -26% in a week (CoinGecko via FinanceFeeds, -26.6% over 7 days)
// - Gold -32% from its January peak $5,595 (metalcharts / meltvalue: 32.1% below record at $3,793)
// - Central banks bought 321 tonnes in Q3 2026, +42% YoY (World Gold Council)
// - Supporting: BTC spot ETF outflows $1.8B in the week ended 4 Dec (Farside);
//   gold ETF holdings record 4,256 tonnes, $31B record Q3 inflows (WGC).
// Angle: crash behaviour contrast — BTC holders sell into the fall, central
// banks buy gold into its fall. Faces gold's own risk (its 32% drawdown) and
// still lands: the fall is the evidence, not the objection.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Gold. When Bitcoin drops 26% in a week, holders sell; when gold drops 32% from its peak, central banks buy 321 tonnes. Follow the buyers.";

// Guard: enforce the sealed gate (1-140 chars) BEFORE writing anything.
const len = [...LINE].length; // code points, not bytes
if (len < 1 || len > 140) {
  console.error(`LINE must be 1-140 characters, got ${len}`);
  process.exit(1);
}
if (/[\n\r]/.test(LINE) || LINE.trim().length === 0) {
  console.error("LINE must be a single non-blank line");
  process.exit(1);
}
for (const ch of LINE) {
  const code = ch.charCodeAt(0);
  if (code < 0x20 || code === 0x7f) {
    console.error("LINE contains a control character");
    process.exit(1);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
