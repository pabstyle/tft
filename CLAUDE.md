# Working in this repo

Read `ARCHITECTURE.md` first. It says what each part does and which file to change.

agrim wants a record of the work, so in the same commit or push as any finished piece of work:

- Add an entry to `LOG.md`: newest day first, one or two plain sentences on what changed and why. Include decisions agrim made, results of tests, and things tried and dropped. Skip small fixes. Link the file that has the details instead of repeating them.
- Update `ARCHITECTURE.md` if a part was added, removed or moved, if data flows differently, or if its "Built so far" table is out of date.

Dates are agrim's, in Sydney time. Commit rules and test commands are in `README.md`.

## What counts as evidence for a rule

While the foundational rules are being found, don't run the sim to test one: "the sim isnt really necessary for testing in this phase. the sim is only really necessary when checking implementation right" (agrim, December 29, 2026). Test a rule against what agrim judged, from the starting hexes, as `tools/rival_targets.mjs` does, and count an exact tie as undecided. What is said below about `mechanics.mjs` is for checking that a settled rule was built right. Old guesses still in the code are in `sim/OLD_GUESSES.md`.

Never keep, drop, rank or leave alone a sim rule because of who wins or what the sim's odds are (agrim, December 25, 2026). Read what the rule is about from a recording, then compare with `node tools/mechanics.mjs --before origin/main` in `sim/`, which reports hits, attack times, targets, steps and casts first and winners last. Run it with `--noise` too: a change no bigger than luck makes says nothing. The tool has its own tests, so add one when you change what it measures. If the recordings can't settle it, say so. The levels and every rule's grade are in `sim/EVIDENCE.md`: update it when a rule changes. Don't use the sim's odds to call a real result lucky or unlikely.

These rules and readings are the basis of everything, so when in doubt, it doesn't count: proof "should be close to irrefutable" (agrim, December 29, 2026). A reading counts only if agrim judged or read it. A number on the screen that a script or an AI copied is theirs. A script's readings count for the score once agrim has found no mistake in a random sample of 59, only for the recordings the sample came from, and an AI's never do, however many AIs agree. What proves a rule is in `sim/RETEST.md` (proposed, agrim hasn't confirmed it). Never call a rule proven because Riot states part of it, and quote Riot only from the page or the game's files. Label new readings in `vod-fights/sources.json`. What each rule rests on is in `sim/rules/evidence.json`: update it when a rule changes, then run `node tools/rules_table.mjs` in `sim/` to rewrite `sim/RULES.md`. Each entry names the readings and rules it rests on, and `node tools/evidence.mjs --impact NAME` lists what falls with one. If a test says a rule changed since it was last read, read it and the rules above it before running `--reread RULE`. If a test says that a proven rule has lapsed, read its cases and its code again before running `node tools/evidence.mjs --confirm RULE`. `mechanics.mjs` prints what counts as the main score and the rest below it.

## Branch names

Name each new branch after the change it holds, such as `sim/shyvana-dragon-attacks`, never the default `claude/project-thread-xxxx` (agrim, December 25, 2026). Leave merged branches alone.

## Commit author

agrim directs this project, so commits list them as the author and Claude as the co-author (agrim's choice, December 23, 2026). Run this once in each clone:

    git config user.name pabstyle
    git config user.email 319351519+pabstyle@users.noreply.github.com

Use that GitHub address, never agrim's real email, because commit addresses become public if the repo does. End every commit message with the `Co-Authored-By: Claude ...` line, so Claude's part stays on record. Don't rewrite old commits to change their author.

## Recordings are read by Codex

agrim handed the reading of recordings to Codex (GPT-6.3 Astra) on December 25, 2026. You write the sim and interpret the findings independently; Codex measures and reviews; agrim decides. How it works: [research/README.md](research/README.md). `AGENTS.md` is for Codex.

- **Before starting sim work**, fetch, then look in `research/findings/` and `research/discussion/` and at branches called `research/...` for anything new.
- **When you need something measured**, write a request instead of reading the recording yourself. Give the recording, round, unit, moment and what to measure.
- **Never let Codex see what is expected** while a request is open: not in the request, a commit message, a pull request or `LOG.md`. That covers sim values, earlier readings, and a reason that gives the answer away.
- **Write down what you expect before the finding arrives**, in `/mnt/project-files/research-keys/` under the request's file name, which Codex can't reach. Copy it to `research/discussion/` once the finding is pushed.
- **Don't edit a finding.** Doubts go in `research/discussion/`, with the frame they are about.
- What Codex's readings can be relied on for is in [research/discussion/0001-calibration.md](research/discussion/0001-calibration.md). Since then it has also been right on first small Mana rises when the request asks for them (0002), attack times (0003), and starting hexes and steps (0005). Check the frames yourself for anything else, such as when a pose changes.
- When a finding is used, add it to `LOG.md`.
