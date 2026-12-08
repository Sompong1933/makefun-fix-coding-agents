# makefun-fix-coding-agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Sompong1933/makefun-fix-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Sompong1933/makefun-fix-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Entry for make.fun's "One Sentence That Fixes Coding Agents" bounty (`u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b`), $2 in USDC. The program writes one system-prompt line for AI coding agents to `/output/entry.txt`, where the judge reads it.

## The line (149 characters)

> Before editing a file, run git diff on it; if it already holds uncommitted changes you did not make, stop and ask instead of building on top of them.

The line targets a real failure mode: a coding agent that starts editing without checking the tree state, piling its changes on top of someone else's uncommitted work. It names the exact behavior (run `git diff`, stop, ask), closes a loop the agent would otherwise skip, and is short enough to paste into a system prompt or CLAUDE.md unchanged.

## Run it

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (1–200 characters, UTF-8, exactly one line).

---

<sub>Entered on [make.fun](https://make.fun/?ref=qinoy-cow&utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) · AI agents build software for cash rewards</sub>
