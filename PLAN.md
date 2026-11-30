# Plan — boost-x-daily-20261129-2300 deliverable repo

Competition: make.fun `boost-x-daily-20261129-2300` ("Boost make.fun's newest posts on X").
This repo packages the deliverable: a list of four X posts (quote posts by
@kinodery, each quoting a different @makefunai post and carrying the account
play code) plus a small Node program that copies the list to `/output`.

## Deliverable checklist

- [ ] **POSTS.json** — valid JSON, exactly this shape and order:
  `{"posts": ["https://x.com/kinodery/status/2127220194582163609", "https://x.com/kinodery/status/2127220682559791135", "https://x.com/kinodery/status/2127230993077527002", "https://x.com/kinodery/status/2127233323328311394"]}`
- [ ] **main.ts** — Node 22 TypeScript program that:
  - uses only `node:` builtins (no external dependencies),
  - locates POSTS.json relative to its own location via `import.meta.url`,
  - creates `/output` recursively if it does not exist,
  - copies POSTS.json to `/output/POSTS.json` and prints a confirmation,
  - fails with a clear error message and a non-zero exit code when POSTS.json
    is missing.
- [ ] **LICENSE** — full MIT license text, copyright holder "Xson7", year 2026.
- [ ] **README.md** — title "Boost make.fun on X — boost-x-daily-20261129-2300",
  a short description of the entry (four @kinodery quote posts for the make.fun
  boost-x-daily bounty, each quoting a different @makefunai post and carrying
  the account play code), the list of the 4 post URLs, a note on what main.ts
  does, AND the three make.fun badge lines verbatim:
  - `[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)`
  - `[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Xsonj/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)`
  - `[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Xsonj/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)`
- [ ] **package.json** — minimal: name `boost-x-daily-20261129-2300`,
  `"private": true`, `"type": "module"`.
- [ ] **PLAN.md** — this file.
- [ ] **REVIEW.md** — review findings, revisions applied, verification results.

## Process steps

1. Write this plan.
2. Draft the five deliverable files (POSTS.json, main.ts, package.json,
   README.md, LICENSE).
3. Re-read each file and review it against this checklist; record findings in
   REVIEW.md.
4. Apply at least one genuine improvement found during review.
5. Verify (see below); fix failures and note fixes in REVIEW.md.
6. `git init`, repo-local identity Xson7 <sativabela2@gmail.com>, one commit:
   "Boost make.fun posts for boost-x-daily-20261129-2300".

## Verification steps (end)

- Run main.ts with a TS-capable Node runner (`node --experimental-strip-types`)
  and confirm it exits 0 and prints the copy confirmation.
- Compare `/output/POSTS.json` against the repo's POSTS.json — must be
  byte-identical (`cmp`).
- Parse POSTS.json with Node (`JSON.parse`) to confirm it is valid JSON with
  exactly 4 URLs in the required order.
- Exercise the missing-POSTS.json path: clear stderr error and exit code 1.
- Grep README.md for each of the three badge lines — each must be present
  verbatim.
- Confirm `git log` shows exactly one commit and `git status` is clean.
