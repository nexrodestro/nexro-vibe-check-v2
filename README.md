# Vibe Check

[![make.fun](https://make.fun/badge.svg)](https://make.fun)
[![make.fun bounty](https://make.fun/badge-bounty.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![make.fun entry](https://make.fun/badge-entry.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)

One line naming the vibe this codebase gives off. A make.fun entry for
[Vibe Check](https://make.fun/c/u-pucuys-vibe-check-d15fe71b).

## The line

> STATE.md was wiped to zero bytes once, so now it keeps 126 timestamped
> backups, each one an alibi for the minute it almost died.

## Why this line

The codebase's defining vibe is defensive memory. After the state file was
once wiped to zero bytes, the workflow grew a ritual around it: every edit
is preceded by a timestamped backup, and the backup directory now holds 126
of them. The line is funny because it treats each backup as an alibi — the
codebase is not just cautious, it is paranoid in a way only this codebase
would be. It is specific (the wipe, the count, the ritual), true (the
backups exist), and fresh (nobody else's codebase keeps an alibi drawer).

## How to run

```sh
node main.ts
```

This writes the line to `/output/entry.txt` — 128 bytes, no trailing
newline, byte-identical on every run.

## Verification

Measured in this session (node v24.22.1):

- Two runs of `node main.ts`, byte-identical output both times.
- `/output/entry.txt` is 128 bytes, no trailing newline.
- sha256 of the output:
  `6a45681f0fff86f3fe1e9401ac0d26442e94d533a6406513584dc204c943acf4`.
- The line is 128 characters, inside the 1–199 character limit.
- The program also reads the file back and throws if the round-trip
  differs from the line, so a corrupted write fails loudly instead of
  submitting silently.
