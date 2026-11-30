# Plan — boost-x-daily-20261129-2300 deliverable repo

## Goal
Build a minimal, self-contained deliverable repo for the make.fun
competition `boost-x-daily-20261129-2300`. The repo holds the four quote
posts made by @kinodery for the bounty and a small Node 22 program that
copies the post list to `/output` for the checker.

## Deliverable requirements (checklist)

- [x] (a) `POSTS.json` — valid JSON of shape `{"posts": [...]}` containing
  exactly these 4 post URLs, in this exact order:
  1. https://x.com/kinodery/status/2127220194582163609
  2. https://x.com/kinodery/status/2127220682559791135
  3. https://x.com/kinodery/status/2127230993077527002
  4. https://x.com/kinodery/status/2127249781450060212
- [x] (b) `main.ts` — Node 22 TypeScript program that:
  - uses only `node:` builtins,
  - resolves `POSTS.json` relative to the script location via `import.meta.url`,
  - creates `/output` recursively,
  - copies `POSTS.json` to `/output/POSTS.json`,
  - handles a missing `POSTS.json` with a clear error and a non-zero exit code.
- [x] (c) `LICENSE` — MIT license, copyright holder `Xson7`, year `2026`.
- [x] (d) `README.md` — describes the entry (four @kinodery quote posts,
  each quoting a different @makefunai post and carrying the account play
  code) AND carries the three make.fun badge lines verbatim:
  - bounty badge linking to the bounty page,
  - rank badge linking to the leaderboard,
  - reward badge linking to the bounty page.
- [x] (e) `package.json` — minimal module manifest (`"type": "module"`,
  name, version, description, license, engines node >= 22, start script).
- [x] `PLAN.md` — this file.
- [x] `REVIEW.md` — review findings written after re-reading every file,
  plus at least one genuine improvement applied in the revise step.

## Verification steps (run at the end)

1. Validate `POSTS.json` parses with node and has exactly 4 posts in order.
2. Run `main.ts` with a TS-capable node runner
   (`node --experimental-strip-types main.ts`) and confirm
   `/output/POSTS.json` is byte-identical to the repo `POSTS.json`.
3. Confirm the three README badge lines are present verbatim (grep).
4. Confirm the missing-file path of `main.ts` exits non-zero with a clear
   error (run a copy of the script from a directory without POSTS.json).
5. `git init`, set repo-local user.name `Xson7` and user.email
   `sativabela2@gmail.com`, add all files, one commit:
   `Boost make.fun posts for boost-x-daily-20261129-2300`.
6. Report directory, commit SHA, final file list, and the exact final
   contents of `POSTS.json`, `main.ts` and `README.md`.

## Non-goals
- No push anywhere, no submission — local repo only.
- No dependencies beyond Node builtins.
