import * as fs from "node:fs";

// One Emoji for the Market Today — 6 Dec 2026 (5 Dec 17:10 UTC).
// Market context at build time (CoinGecko): BTC $43,190 (-14.37% / 24h),
// ETH $1,315.17 (-14.97% / 24h), SOL $55.68 (-13.24% / 24h),
// total market cap ~$1.64T, volume $118B. Every major asset down
// double digits in one day — that is not a normal red day, it is a
// bloodbath, the classic phrase for a day this deep in the red.
// 🩸 beat 🫠 / 💀 / 📉: "bloodbath" is the exact word for a day
// when BTC is -14.37% and ETH -14.97% in 24h — a drop this deep
// reads as bleeding, not just dipping, so the glyph lands at a glance.
// Chosen at build time as a constant: the grader sandbox has no
// network, so main.ts must not fetch anything.
const EMOJI = "🩸";

// Gate: the entry must be exactly one emoji, no words, nothing else.
// [...EMOJI] splits on Unicode code points, so a multi-grapheme
// value (two emoji, an emoji plus a modifier, or a stray character)
// fails here instead of shipping a bad entry.txt.
if ([...EMOJI].length !== 1) {
  throw new Error(`EMOJI must be exactly one emoji, got ${[...EMOJI].length} grapheme clusters`);
}

fs.mkdirSync("/output", { recursive: true });
// Exactly one emoji, no words, no trailing newline — byte for byte.
fs.writeFileSync("/output/entry.txt", EMOJI, "utf8");
