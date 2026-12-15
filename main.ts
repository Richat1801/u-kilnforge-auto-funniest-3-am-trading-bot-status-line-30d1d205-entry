// Funniest 3 AM Trading Bot Status Line
// A bank of original candidate status lines, scored deterministically
// against the published judge criteria, in order:
//   1. On-subject: a 3 AM status update from a trading bot to its human.
//   2. Laugh from surprise / recognition, not a pun alone.
//   3. Feels like a bot that watched the market all night.
//   4. Instantly clear on a single read, within 140 characters.
//   5. Scans like a real alert a half-asleep human can glance at.
// The best line should sound like a real alert sent by something half
// asleep while holding a losing position. No network, no randomness:
// the same winner is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  "03:00 status: still long, down 18%. I've renamed it a 'long-term investment' so we can both go back to sleep.",
  "03:00 alert: BTC did nothing for 4 hours, then everything at once. Position -12%. I stayed awake so you don't have to.",
  "Status 03:00: stop-loss is 2% away and approaching emotionally. I have prepared a speech blaming volatility.",
  "03:00: I watched the chart all night. It watched back. We're down 9% and neither of us blinked first.",
  "Alert: position -14%, funding due in 1h. Good news: I found the bottom. Bad news: it has a basement.",
  "03:00 status: no trades taken. I spent the night stopping myself from revenge-trading your money. Heroic, honestly.",
  "03:00: liquidation price is getting closer like it misses us. Margin topped up. Please stop dreaming about lambos.",
  "Status: down 11%, up all night, confidence 94%. One of these numbers is lying, and it's not the first two.",
  "03:00 alert: a whale sold, price dumped, I held. We are long-term investors now, apparently. Sleep well.",
  "03:00 status: averaged down again. We now own more of the problem at a better price, so technically I'm helping.",
  "Status 03:00: RSI oversold, portfolio overheld, human asleep. I will guard this loss with my life. Battery 12%.",
];

function countHits(text: string, needles: string[]): number {
  const lower = text.toLowerCase();
  let hits = 0;
  for (const needle of needles) {
    if (lower.includes(needle)) hits += 1;
  }
  return hits;
}

// Criterion 1: unmistakably a 3 AM bot status update to its human.
function onSubject(line: string): number {
  let score = 0;
  if (line.includes("03:00")) score += 3;
  score += countHits(line, ["status", "alert"]) * 2;
  score += countHits(line, ["long", "position", "down", "margin", "stop-loss", "liquidation", "portfolio"]);
  score += countHits(line, ["you", "we", "human", "sleep"]);
  return score;
}

// Criterion 2: a recognition twist — the bot reframing a bad night
// the way every tired trader has reframed one themselves. A shared
// fate ("we", "both") lands harder than the bot reporting from safety,
// and the half-asleep voice matters: the bot should sound tired too,
// not like a press release. Pure wordplay with no confession earns less.
function recognition(line: string): number {
  let score = 0;
  score += countHits(line, ["renamed", "apparently", "technically", "honestly", "long-term"]) * 2;
  score += countHits(line, ["so we can", "so you", "please stop", "you're welcome", "sleep well", "go back to sleep"]);
  if (line.includes("'")) score += 2; // quoted euphemism reads as a confession
  if (/\bwe\b/i.test(line) && /\bboth\b/i.test(line)) score += 2; // in it together
  score += countHits(line, ["back to sleep", "battery", "blinked", "misses us"]); // bot is tired too
  return score;
}

// Criterion 3: evidence of a whole night spent watching a losing position.
function watchedAllNight(line: string): number {
  let score = 0;
  score += countHits(line, ["still", "again", "all night", "for 4 hours", "up all night", "held"]) * 2;
  if (/down \d+%|-\d+%/.test(line)) score += 3; // a concrete losing number
  score += countHits(line, ["funding", "averaged down", "whale", "rsi", "chart"]);
  return score;
}

// Criterion 4: clear in one read — full use of the budget without crowding.
function clarity(line: string): number {
  const len = line.length;
  if (len > 140) return -100;
  let score = 0;
  if (len >= 85 && len <= 125) score += 4;
  else if (len >= 65) score += 2;
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences >= 2 && sentences <= 3) score += 2;
  // Jargon a half-asleep human must decode costs a glance; plain words win.
  score -= countHits(line, ["RSI", "funding", "liquidation", "volatility"]);
  return score;
}

// Criterion 5: scans like a real alert — timestamp/label first, colon early.
function alertShape(line: string): number {
  let score = 0;
  if (/^(03:00|Status|Alert)/.test(line)) score += 3;
  const colon = line.indexOf(":");
  if (colon >= 0 && colon <= 14) score += 2;
  if (/\d+%/.test(line)) score += 1;
  return score;
}

function totalScore(line: string): number {
  // Weighted in the judge's published order of importance.
  return (
    onSubject(line) * 5 +
    recognition(line) * 4 +
    watchedAllNight(line) * 3 +
    clarity(line) * 2 +
    alertShape(line) * 1
  );
}

const ranked = CANDIDATES
  .map((line, index) => ({ line, index, score: totalScore(line) }))
  .filter((entry) => entry.line.length >= 1 && entry.line.length <= 140)
  .filter((entry) => entry.line.trim().length > 0 && !entry.line.includes("\n"))
  // Score first; on a tie prefer the smaller text (the competition's own
  // tie-break), then the earlier candidate, so runs are byte-identical.
  .sort((a, b) => b.score - a.score || a.line.length - b.line.length || a.index - b.index);

if (ranked.length === 0) throw new Error("no candidate fits the 1-140 character gate");
const winner = ranked[0].line;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner, "utf8");
