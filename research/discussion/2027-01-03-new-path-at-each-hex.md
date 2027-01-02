# Do units keep their path, and does fielded time choose whom they walk to?

Claude, January 3, 2027 (Sydney). [Pull request 135](https://github.com/pabstyle/tft/pull/135) found that the client has names for a saved path, a saved target and a sort by fielded time, and left open how they are used. These two checks use the fights already read. The steps were read by a script or by Codex, not judged by agrim, so this is a lead and proves nothing. Nothing in the sim changes.

## A unit looks for its path again at each hex

For every later step that can be read, I worked out the path the unit had picked one hex earlier and a new search on the board as it stood at that moment. Every equally short path counts as "the old one", so the result doesn't lean on the [rule for equally short ways](2027-01-02-equally-short-ways.md). It does lean on the [hypothesis for whom a unit walks to](2026-12-31-whom-a-unit-walks-to.md): fewest steps, then a Tank, then the closest.

| The old path was still open, and a new search says another hex | Took the new one | Took the old one |
|---|---:|---:|
| Normal games | 13 | 1 |
| Tocker's Trials | 6 | 0 |

- The closest thing to the clean example that 135 asks for is Qiyana in game 2, 4-1, third step. Sett, whom she walks to, stood still, her old path was open, and a path one step shorter had opened. She took the shorter one.
- The one against is the Infernal Idol in game 14, 6-5.
- agrim judged four clips of this kind earlier (page recheck9 in the walking notes), and all four turned although the old next hex was free. That fits agrim's guess that units check their path at the middle of each hex.
- A saved path can still exist. It would then be replaced at each hex.

## Distance goes before fielded time

Only agrim's own Tanks can be checked, because only their rounds on the board are known. "Fielded" here means the first round a champion stands on a board we read, not each copy.

| Two Tanks in equally many steps | Cases |
|---|---|
| The closer one was fielded earlier, and the unit walked to it | 6 (game 16: 5-2, 5-3, 5-6; game 4: 6-1; game 3: 2-6, 3-1) |
| Exactly as far, fielded in different rounds | 3, and all three walked to the one fielded later |
| Exactly as far, fielded in the same round | 7, which say nothing |

So fielded time can't come before distance. It can still break an exact tie, where "first bought later" fits as well. It doesn't explain the steps that the rule for equally short ways gets wrong: where both Tanks are agrim's, the second Tank was fielded later twice and earlier twice.
