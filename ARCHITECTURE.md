# Architecture

How the project fits together. For what was done and when, see [LOG.md](LOG.md). Each folder's README has the details.

## The goal

An AI system with the game understanding of a 1k LP Challenger player: given what that player could see, it makes the decision they would make and explains why. Claude can't be retrained, so the understanding has to come from things put in front of it: exact game data, agrim's playbook, tools that work out numbers, and an exam that shows where it is wrong. The [project plan](https://claude.ai/artifact/8cVs3YuvzTo7WXa3SKjWEa) has the roadmap.

## Built so far

| Part | State |
|---|---|
| Game data | Built for patch 19.2b |
| Roll odds calculator | Built. An economy calculator isn't started. |
| Combat simulator | Built, all 94 champions in it (some partly). Being corrected against real fights. Open problems in order: [sim/STATUS.md](sim/STATUS.md). What is still guessed about each ability: [sim/ABILITIES.md](sim/ABILITIES.md) |
| Fight reading | Works on agrim's recordings, partly by script and partly by eye |
| The app | Built: simulator, recorded fights and roll odds. A replay shows the game's three panels (Damage, Blocked, Shields and healing), beside the real numbers for a recorded fight |
| Research handoff | Set up: Codex reads recordings on request, Claude writes the sim ([research/](research/README.md)). Codex's accuracy is measured ([score](research/discussion/0001-calibration.md)), and requests 0001 to 0013 are answered. Gemini was tried as a second reader on one fight ([score](research/discussion/2026-12-27-gemini-trial.md)) |
| Event logging and tracker, playbook, exam | Not started |

## How the parts connect

```
MetaTFT's file, Riot's notes, agrim's reference          agrim's recordings
                     |                                           |
                     v                                           v
                 game-data/                                 vod-fights/
                 |        |                      boards, then real results
   frozen per    |        |                          |             |
   patch         v        v                          v             |
             sim/      calculators/          sim/predictions/ <----+
               |            |                (saved before results are seen)
               |            |                          |
               |            |                          v
               |            |                 fixes to the sim's rules
               v            v
                    app/   <----  also reads vod-fights/
                     |
                     v
          one HTML page, opened by its link
```

| Folder | Takes in | Gives out | Written in |
|---|---|---|---|
| [`game-data/`](game-data/README.md) | MetaTFT's file, corrections from patch notes, agrim's reference | `data/*.json` for the current patch | Python |
| [`calculators/`](calculators/README.md) | `game-data/data/` | Exact odds, for Claude to call | Python |
| [`sim/`](sim/README.md) | A frozen patch file made from `game-data`, and a fight file | Win odds, lengths, deaths, damage and casts over many runs | JavaScript (Node) |
| [`vod-fights/`](vod-fights/README.md) | Recordings on agrim's computer (not in the repo) | Fight files (boards), `RESULTS.md` (what really happened) and `routes_first_5s.csv` (where units walked, which `sim/tools/paths.mjs` compares with the sim and `sim/tools/walk_speed.mjs` reads Move Speed from). `target_ties/` has who units attacked next, `walk_after_kill/` how long they wait when a target dies, `home_or_visitor.csv` whose arena each fight was on, and `tockers_2026-12-24/` agrim's Tocker's Trials run, the seven movement test runs (two more are planned in `plan3/`) and the loot table. `own_casts_2026-12-24.md` has how agrim's own champions cast in three more Tocker's runs (`tockers_2026-12-24b/` to `d/`), whose fights aren't for scoring. `panels/` has every hit from the live damage panel in 33 fights, `attack_gaps.csv` the time between attacks in 60 (made by `sim/tools/attack_gaps.mjs` from bar readings that stay outside git), `cast_gaps.csv` when a cast ended and the next attack left, for 556 casts (`sim/tools/cast_gaps.mjs`), and `damage_readings_2026-12-24.md` what was read for champions whose damage was off | Python |
| [`app/`](app/README.md) | The sim engine, fight files, what was read later (`sim/predictions/extras.mjs`) and game data | `app/tft.html`, one page that runs in the browser with no server and shows the version it was built from | JavaScript |

## Inside the simulator

- **Numbers** (`sim/patches/`) are frozen per patch, so an old recording is always run with its own patch.
- **Rules** (`sim/rules/`), such as targeting and Mana, are versioned apart from the numbers. Each one is marked with where it came from: Riot, agrim, measured, inferred or guessed. `rules/evidence.json` says which cases each one stands on and who read them, and which rules and readings it is built on. `tools/evidence.mjs` works out which are proven, lists what falls with a rule or reading, and names every rule whose entry, readings or code changed since somebody last read it, and any general sim code that changed without belonging to a rule (`rules/traced.json`), and `tools/rules_table.mjs` writes [sim/RULES.md](sim/RULES.md) from it. Rules are tested without the sim for now: `tools/rival_targets.mjs` compares them on agrim's judged targets from the starting hexes, and [sim/OLD_GUESSES.md](sim/OLD_GUESSES.md) lists the guesses still in the targeting and movement code.
- **Engine** (`sim/src/engine.js`, `targeting.js`) runs one fight from a seed. The same seed gives the same fight.
- **Decisions**: when a target, hex, attack or ability becomes final, and what can undo it, is in [sim/DECISIONS.md](sim/DECISIONS.md). An ability is final once the Mana bar empties; a stun doesn't stop it. A test checks after every tick that the event log, the counters and the board agree.
- **Content** (`sim/src/content/`) has the code for champions, items, traits and augments. Every augment in the game data is either built or listed as having no effect in a fight ([sim/AUGMENTS.md](sim/AUGMENTS.md)). A champion without its own code gets a simple stand-in, so a fight always runs. What a trait puts on the board before a fight (Beach Pop's instruments, the Infernal Idol) is placed by `traitSummons` in `sim/src/setup.js`, which the app's editor uses too. Units can also join during a fight (Pentakill's ghouls).
- **Batches** (`sim/src/batch.js`) run a fight many times and compare the spread with a real fight.
- **Matched runs** (`sim/src/lineup.js`) force the luck seen in a recording, then line both fights up event by event.

The app packs this same engine into the page, so the page and the command line follow the same rules.

## How the sim gets checked

1. Boards are read from a recording, on both sides, including augments.
2. The sim's predictions are saved and committed.
3. Only then are the results read and scored.
4. Fights are judged by their events, from single hits and decisions down to totals. Who wins is reported last and is never a reason for a rule (agrim). `sim/tools/mechanics.mjs` (with `--games` for the two games Codex read hex by hex, in each folder's `readings.json`) compares two versions that way and lists the first difference in every fight, which sets what to work on. Its main score takes only what agrim judged ([`vod-fights/sources.json`](vod-fights/sources.json) says who read what), and the rest is printed below it. [sim/RULES.md](sim/RULES.md) says which rules are proven that way, [sim/EVIDENCE.md](sim/EVIDENCE.md) has the details, and [sim/RETEST.md](sim/RETEST.md) is the plan for testing the others with agrim.
5. The misses lead to fixes. From then on those fights count as used, and a fair test needs a new recording.

Rounds where an item goes on a champion mid-fight are left out (agrim's rule).

## Where things live

| Thing | Place |
|---|---|
| Code, data, fights, predictions | This repo, branch `main` |
| The app for everyday use | [TFT tools](https://claude.ai/artifact/KL7eWcvx4iP1W7PGs8P8v4), private to agrim. It is updated by hand after a build. |
| Boards saved in the app | agrim's browser only |
| Recordings | agrim's computer only |
| Decisions and why | [LOG.md](LOG.md), under the day they were made. The evidence for each sim rule, and ideas that were tried and dropped, are in [sim/STATUS.md](sim/STATUS.md) |
| Goals, roadmap, open questions | The [project plan](https://claude.ai/artifact/8cVs3YuvzTo7WXa3SKjWEa) |

## Who does what

Codex reads the recordings and reviews code, Claude writes the simulator, and agrim decides (agrim, December 25, 2026). They work through files in [`research/`](research/README.md): a request, a finding and a discussion for each question. Codex reads from a copy of the repo without the simulator, its predictions or earlier readings, so that its measurements are blind. Its instructions are in [AGENTS.md](AGENTS.md), Claude's in [CLAUDE.md](CLAUDE.md).

## Which file to change

| To change | Go to |
|---|---|
| A champion's ability | `sim/src/content/champions.js`, `champions_mid.js` or `champions_high.js`, then `node sim/tools/abilities.mjs` to remake the list of gaps and `sim/tools/score_all.py` to check every recorded fight (`--rate` for damage per second of every champion, `--why NAME` for one, fight by fight) |
| An augment | `sim/src/content/augments.js` (seen in recordings), `augments_more.js` (from the text only) or `heroes.js` (hero augments), then freeze the patch again |
| How all fights work | `sim/rules/set19.json`, and `sim/src/engine.js` if it needs new code |
| A wrong game number | `game-data/corrections/`, then rebuild and freeze the patch again |
| Add a recorded fight | `vod-fights/`, plus `RECORDINGS` in `app/build.mjs` for a new recording |
| Ask for something to be measured in a recording | A new file in `research/requests/` |
| How recordings are read | `vod-fights/reader/`, starting with its `GUIDE.md`. `kit/` holds the scripts for boards, consumables, damage panels and results |
| A button, tab or layout | `app/` |
| Move to a new patch | The "each new patch" steps in `game-data/README.md`, then those in `sim/README.md` |
