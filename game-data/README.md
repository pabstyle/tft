# TFT game data

One set of game data for the current patch, built from three layers. `data/report.json` says which patch and which source files it came from.

| Layer | Folder | What it gives |
|---|---|---|
| 1. MetaTFT's public file | `snapshots/metatft/` | Champions, traits, items, augments and encounters. Every version is kept. |
| 2. Corrections | `corrections/` | Fixes from Riot's patch notes, such as hotfixes, plus missing values |
| 3. Reference | `reference/` | agrim's Set 19 reference: shop odds, player damage, loot, encounter odds, unlock conditions |

Riot's Data Dragon (`snapshots/data_dragon/`) is used only to confirm IDs and which content is live.

## The data

| File in `data/` | Holds |
|---|---|
| `champions.json` | 94 champions: stats at 1, 2 and 3 stars, unlock, ability text with real numbers |
| `traits.json`, `items.json`, `augments.json`, `encounters.json` | Same idea, with reward tables and odds where known |
| `rules.json` | Economy and round rules. `calculator_values` has them as plain numbers. `combat_rules` has formulas worked out in game, with the evidence (edit in `combat_rules.json`). |
| `other_units.json` | Summons, transformed forms and dummies |
| `report.json` | What was corrected, checked and left open in the last build |

Every entry has an `id` (the one MetaTFT and Data Dragon use), `sources`, `disputes` if something still needs an in-game check, and `confirmed_in_game` once one is done. `unconfirmed` marks a value nobody plans to check. Edit these in `disputes.json`, `in_game_checks.json` and `unconfirmed.json`. `values` holds raw points as `[star, value]` (or `[tier, value]` for traits, `[stage, value]` for some items). For champions, a missing star keeps the value before it.

## Commands

    python3 scripts/build.py             # download the latest files and build
    python3 scripts/build.py --offline   # rebuild from the saved copies

Needs Python 3.9 or later and nothing else. It exits with status 1 when something needs a look, and `data/report.json` has the details.

## Each new patch

1. Run the build. It saves MetaTFT's new file. If the layout changed, it stops and leaves the old data alone.
2. Copy `patch_changes/19.2.json` to a file for the new patch and fill in the changes from Riot's notes. The build fails until this file exists.
3. Run it again. Anything marked `stale` is missing from MetaTFT's file, so add it to `corrections/<patch>.json`.
4. Go through `open_differences` in the report. After a patch, most will be the reference going out of date. Once one is explained, add it to `accepted_differences.json` with the reason.
5. Check the economy, loot and encounter numbers against the notes by hand. They exist only in the reference, so the build can't tell when they change.

Go through `in_game_checks.json` too, since a patch can change what was confirmed.

For a hotfix, add `corrections/<patch>.json` (such as `19.2c.json`) and run the build. A correction is applied only while the file still has the old value.

A new set needs a new MetaTFT address in `scripts/build.py` and a new reference.
