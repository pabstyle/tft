# Working in this repo

Read `ARCHITECTURE.md` first. It says what each part does and which file to change.

agrim wants a record of the work, so in the same commit or push as any finished piece of work:

- Add an entry to `LOG.md`: newest day first, one or two plain sentences on what changed and why. Include decisions agrim made, results of tests, and things tried and dropped. Skip small fixes. Link the file that has the details instead of repeating them.
- Update `ARCHITECTURE.md` if a part was added, removed or moved, if data flows differently, or if its "Built so far" table is out of date.

Dates are agrim's, in Sydney time. Commit rules and test commands are in `README.md`.

## What counts as evidence for a rule

Never keep, drop, rank or leave alone a sim rule because of who wins or what the sim's odds are (agrim, December 25, 2026). Read what the rule is about from a recording, then compare with `node tools/mechanics.mjs --before origin/main` in `sim/`, which reports hits, attack times, targets, steps and casts first and winners last. Run it with `--noise` too: a change no bigger than luck makes says nothing. The tool has its own tests, so add one when you change what it measures. If the recordings can't settle it, say so. The levels and every rule's grade are in `sim/EVIDENCE.md`: update it when a rule changes. Don't use the sim's odds to call a real result lucky or unlikely.

## Branch names

Name each new branch after the change it holds, such as `sim/shyvana-dragon-attacks`, never the default `claude/project-thread-xxxx` (agrim, December 25, 2026). Leave merged branches alone.

## Commit author

agrim directs this project, so commits list them as the author and Claude as the co-author (agrim's choice, December 23, 2026). Run this once in each clone:

    git config user.name pabstyle
    git config user.email 319351519+pabstyle@users.noreply.github.com

Use that GitHub address, never agrim's real email, because commit addresses become public if the repo does. End every commit message with the `Co-Authored-By: Claude ...` line, so Claude's part stays on record. Don't rewrite old commits to change their author.
