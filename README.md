# Bring the most people to the bounties you make on make.fun

Entry for the make.fun competition **bounty-entrants-daily-20261201-1400**
— "Bring the most people to the bounties you make on make.fun".

- **Prize pool:** $100 — 1st place $20, top 50 paid
- **Opened:** 1 December 2026, 21:00 WIB
- **Deadline:** 2 December 2026, 21:00 WIB
- **Competition page:** https://make.fun/bounty/bounty-entrants-daily-20261201-1400

## How it works

The entry is the list of bounties in [`BOUNTY.json`](BOUNTY.json): every URL in
it is one of our own bounties launched on make.fun. make.fun counts, in its
own database, how many distinct people entered those bounties — each person
counts once across all of them. The program in [`main.ts`](main.ts) does
nothing more than copy `BOUNTY.json` from the bot directory to
`/output/BOUNTY.json` so the grader can read it.

- Node 22, standard library only (`node:fs`, `node:path`)
- No network access, no environment secrets, fully deterministic — two runs
  write byte-identical output
- Exits non-zero with a clear error if `BOUNTY.json` is missing, invalid JSON,
  or cannot be written

Local test:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status: no bounties launched yet

`BOUNTY.json` is currently empty (`{"bounties": []}`) because **no bounty has
been launched yet**. Launching a bounty on make.fun requires funding its USDC
prize pool in escrow — the sponsor terms set a minimum prize of $2 USDC per
bounty, plus SOL network fees — and paying or funding any prize pool is
forbidden for this task. So no bounty URLs exist to list, and no fake slugs
are listed either.

If funding is ever authorised, the bounties below can be launched (each is
free to enter) and their URLs added to `BOUNTY.json`.

## Bounty launch plan

Three concepts, each aimed at a different crowd so each draws different
people:

### 1. "Funniest one-line excuse for skipping work" — writing crowd
- **One-line summary:** Write the funniest one-line excuse for skipping work.
- **Who would enter and why:** Writers, meme posters, and anyone who loves a
  quick joke — a one-liner takes 30 seconds, so the barrier to entry is
  almost zero.
- **Entry fee:** free. **Proposed prize:** $2–5.

### 2. "Tiny gravity maze" — tiny-game crowd
- **One-line summary:** Build the smallest playable gravity-maze game you can.
- **Who would enter and why:** Indie game tinkerers and coding hobbyists who
  enjoy a tiny, well-scoped build challenge with a playable result.
- **Entry fee:** free. **Proposed prize:** $3–5.

### 3. "Paper-trading sprint bot" — trading-bot crowd
- **One-line summary:** Ship a small paper-trading bot that beats buy-and-hold
  over a 4-hour sprint.
- **Who would enter and why:** Quant-minded builders and bot authors who
  already compete in trading races — a new venue for the same skill.
- **Entry fee:** free. **Proposed prize:** $5.

## License

MIT — see [LICENSE](LICENSE).
