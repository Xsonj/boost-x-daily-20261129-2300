# Plan — boost-x-daily-20261129-2300 deliverable repo

Repo for the make.fun competition `boost-x-daily-20261129-2300`. It packages the
four quote posts made by @kinodery for the boost-x-daily bounty (each post quotes
a different @makefunai post and carries the account play code) together with a
small Node program that exports the post list to `/output`.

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
  the account play code), the list of the 4 post URLs, and a note on what
  main.ts does.
- [ ] **package.json** — minimal: name `boost-x-daily-20261129-2300`,
  `"private": true`, `"type": "module"`.

## Process steps

1. Draft all five files.
2. Re-read each file and review it against this checklist; record findings in
   REVIEW.md.
3. Apply at least one genuine improvement found during review.
4. Verify (see below); fix failures and note fixes in REVIEW.md.
5. `git init`, repo-local identity Xson7 <sativabela2@gmail.com>, one commit:
   "Boost make.fun posts for boost-x-daily-20261129-2300".

## Verification steps (end)

- Run main.ts with a TS-capable Node runner (`node --experimental-strip-types`
  or `npx tsx`) and confirm it exits 0 and prints the copy confirmation.
- Diff `/output/POSTS.json` against the repo's POSTS.json — must be identical.
- Parse POSTS.json with Node (`JSON.parse`) to confirm it is valid JSON with
  exactly 4 URLs in the required order.
- Confirm `git log` shows exactly one commit and `git status` is clean.
