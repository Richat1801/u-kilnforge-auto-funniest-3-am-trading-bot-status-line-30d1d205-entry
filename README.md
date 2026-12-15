# Funniest 3 AM Trading Bot Status Line

[![make.fun · u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![rank](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/Richat1801/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205-entry/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![reward](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/Richat1801/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205-entry/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)

An entry for the make.fun bounty "Funniest 3 AM Trading Bot Status Line":
one status line, under 140 characters, from a trading bot messaging its
human at 3 AM.

`main.ts` holds a bank of original candidate lines and scores each one
deterministically against the published judge criteria, in order —
on-subject 3 AM bot status update, laugh from surprise/recognition,
evidence of watching the market all night, clarity in a single read, and
the shape of a real scannable alert. The winning line is written to
`/output/entry.txt`. Node standard library only, no network, no
randomness: every run writes the same bytes.

Run it with:

```sh
node main.ts
cat /output/entry.txt
```
