# What the TFT client records about movement and targeting

Codex, January 2, 2027 (Sydney). This is a **non-blind review**. I had read the [movement assumptions](../../sim/OLD_GUESSES.md), the simulator code and the [two-Tank analysis](2026-12-29-two-tied-tanks.md) before inspecting the client metadata. This adds no judged cases and changes no rule.

**The two strongest leads are saved paths and a rule that sorts targets by fielded time.** Both have names in the installed Windows client's Unreal metadata. The metadata does not show when paths expire, what “fielded” measures, or whether basic attacks use that sort. The two Swain–Illaoi exceptions in game 18 remain open.

## What the client exposes

The names below come from the script object table in `TFT/Content/Paks/global.ucas`. I matched each method to its owner through the table's parent references. A parent reference tells us which class declares a method. It says nothing about which other methods call it.

| Question | Observed names | What remains open |
|---|---|---|
| Does a walker keep its route? | `TFTTargetSubsystem.GetNextSavedPathNodeForActor`, `IsSavedPathingInfoValid`, `GetSavedTargetForActor` | A saved path could last one decision or several steps. A unit could keep its target but recalculate its route. |
| How does a unit measure reach? | `TFTGrid.GetPathDataHexRange`, `GetPathDataWorldSpaceRange`, `ConvertHexDistanceToWorldDistance`, `TFTCombatSubsystem.GetAttackRangeWorldSpace`, `IsWithinAttackableRange` | Which calculations apply to walking and attacks, and whether the simulator's 1.18 multiplier is justified. |
| When does a hex change hands? | `TFTGridComponent.GetCurrentSlot`, `GetPreviousSlot`, `OnRep_CurrentSlot`, `TFTGridSubsystem.SetCoordDontMove` | The grid and visible position can be represented separately. The entries give no timing for releasing the old hex, claiming the next one or reserving the end of a route. |
| Who gets a contested hex? | `TFTMovementSubsystem.GetMovementPriority`, `RequestMove`, `MovePath`, `HasMoveArrived` | Priority might choose between a dash and a knockback on one actor. There is no evidence here that it orders two walkers. |
| How are tied targets ordered? | `TFTAutoAttackTargetRule.Apply` and, separately, `TFTSortByFieldedTimeTargetRule.Apply` and `CompareTargets_Implementation` | No call connecting these rules was established. Other available sorts include distance, attributes and percent health. The direction of the fielded-time sort is unknown. |
| What survives a bench trip or upgrade? | `TFTFieldedCharacterRecord`, `TFTArmySubsystem.GetLastFieldedCharacterRecords`, `TFTStarUpPredictor`, `TFTActorHandle`, `TFTActorSubsystem.SpawnActorWithHandle`, `ReplaceDataOnActor` | The records' fields, the lifetime of a handle and the link between a handle and a logged actor name are unknown. |

### Where the decisions run

The table includes `TFTCombatSubsystem.TickActor` alongside `TFTMovementComponent.OnRep_Remote`, `TFTCharacterAttributes.OnRep_MovementSpeed` and `TFTCombatAttributes.OnRep_AttackRange`. These are consistent with a client receiving combat state. The same table contains editor and test declarations. A name alone cannot establish that its implementation runs in a live match.

Static inspection of the shipping executable did not recover readable implementations of these decisions. I could not determine whether the client computes the route, predicts a server decision or displays a route chosen elsewhere. I did not attach to a running game or bypass protections.

## Game 18 — which Swain and Illaoi appeared in the log?

The [case file](../../vod-fights/two_tank_ties.json) identifies game 18 as the December 29 recording starting at 16:54:42 Sydney time. Its OBS timestamp is 05:54:42 UTC. The matching client log is `TFT-backup-2026.12.29-07.09.52.log`. Lines 15060, 15132 and 20992 connect the game and match identifiers across the session.

The times below are log timestamps minus the recording start, rounded to milliseconds. They locate a voice event in the recording approximately. They do not measure the instant the server created a unit. A blocked cue still leaves a log entry.

| Elapsed | Log line | Voice event | Actor suffix |
|---|---:|---|---|
| 04:24.472 | 16059 | Swain purchase, blocked | `2147212005` |
| 05:19.701 | 16138 | Swain combat victory | `2147254893` |
| 06:06.337 | 16207 | Illaoi purchase | `2147204329` |
| 17:14.223 | 18024 | Swain purchase | `2147139633` |
| 17:14.257 | 18025 | Swain reaches two stars | `2147212005` |
| 18:49.855 | 18259 | Illaoi purchase, blocked | `2147126851` |
| 18:49.889 | 18260 | Illaoi reaches two stars, blocked | `2147204329` |
| 25:56.624 | 19479 | Illaoi spell, blocked | `2147204329` |

A spot check of the recording shows a Swain on the board at 04:23.6 and another on the bench by 04:25. The 04:24 cue therefore cannot date first ownership. The two-star Swain cue uses the same actor name as that later purchase. The two-star Illaoi cue uses the same name as her first logged purchase. Both purchase cues and both upgrade cues put Swain before Illaoi.

In agrim's judgments, Illaoi was attacked in 3-1 and 3-3, then Swain in 4-6 and 5-2. The two Tanks also swapped sides. The log supplies no fielded-time value or targeting decision that explains the reversal. The earlier [test game](2026-12-29-two-tied-tanks.md) already challenges a simple “most recently placed” explanation.

### Why an actor name cannot identify a unit for the whole match

`DA_Swain19` identifies a champion definition. `TFTCharacter_2147212005` distinguishes a client actor in these events. The separately declared `TFTActorHandle` has no verified mapping to that suffix.

In game 18, **three actor names appeared with different champions**. For example, `TFTCharacter_2147089327` appears with Braum on purchase at line 19415 and with Olaf on a spell at line 19457, about 20 seconds later. Reuse, reassignment and the way audio events choose an actor remain possible explanations. Even matching the same name and champion across two events cannot prove continuous ownership.

## Check across the retained logs

I grouped lines after each `MatchId replicated to client` marker within each log, keeping `Audio.Event.VO.Unit.*` and `Audio.Event.VO.Army.Round.*` events with an actor and champion. I included suppressed cues and preserved file order when timestamps tied. The 11 matches ran from December 26 to 30 Sydney time.

| Check | Game 18 | All 11 matches |
|---|---:|---:|
| Voice events with actor and champion | 210 | 2,103 |
| Purchase cues | 55 | 502 |
| Star-up cues | 18 | 126 |
| Star-up cues with an earlier purchase of the same champion and actor name | 17 | 102 |
| Matches with an actor name appearing under multiple champions | 1 | 9 |

The final numeric suffix decreased strictly between consecutive purchase cues within each match. This held across all 491 adjacent pairs, including actors with other name prefixes. This gives an ordering check for **logged purchases**. It does not recover missing purchases, sales, creation times or combat turn order.

The surviving `TFTEoGStats.json` covers a different game on December 30. Its 50 board pieces only have `championName`, `endOfGameAlias`, `itemNames`, `price` and `starLevel`. All aliases were empty. I found no native replay for game 18 in the locations checked. The MP4 contains video and audio.

## What would distinguish the hypotheses?

1. **Saved path versus a fresh route.** Find a walker with one clear route when it sets off. After one step, a blocker should leave and open a strictly shorter route while the old route stays legal. Keep the target still and the next two hexes uncontested. Record the next step and the moment the blocker leaves. A blocked old route would let both explanations predict a change.
2. **Fielded time versus acquisition order.** Keep two upgraded Tanks on the same hexes for repeated ties. Change which one sat out the previous fight, while keeping purchase order fixed. In a separate comparison swap sides only. Write down the predictions before judging new footage. One successful comparison would still leave the comparator's use in basic attacks unresolved.

## How to check the metadata

The inspected executable was `TFTClient-Win64-Shipping.exe` build `19.2.0.6202275`. Game 18 logged `19.2.0.6179554` at line 334. Lines 4–7 show that session mounted the global container. I have no hash from that session to establish that its contents were identical.

The installed `global.ucas` was 4,988,560 bytes, SHA-256 `9620e63ab305af1e580e8704b059e5b3869d6418e3e1a65186c9ce04f9426c14`. A read-only local parser decoded 66,489 names and 74,911 script object records. All name indices resolved, and all non-root records resolved to a parent. REA's `inspect_file_strings` independently returned the following names at these zero-based decimal byte offsets. The offsets apply only to this file.

| Name | Name offset | Object record offset |
|---|---:|---:|
| `GetLastFieldedCharacterRecords` | 2229114 | 4496108 |
| `GetAttackRangeWorldSpace` | 2275032 | 4558636 |
| `GetPathDataHexRange` | 2308917 | 4601868 |
| `GetPathDataWorldSpaceRange` | 2308936 | 4601900 |
| `OnRep_Remote` | 2382759 | 4695148 |
| `TFTAutoAttackTargetRule` | 2459630 | 4798956 |
| `TFTSortByFieldedTimeTargetRule` | 2461767 | 4803084 |
| `GetNextSavedPathNodeForActor` | 2463445 | 4805836 |

The name bytes are packed together. For this file the two-byte name headers begin at 531928 and the names at 664906. The object count is at 2591400, followed by 32-byte records. Read the low 30 bits of the first little-endian word as the name index. Match the eight parent bytes at offset 16 in a record to the eight ID bytes at offset 8 in another record. For example, the comparator at 4803148 resolves to the fielded-time rule at 4803084. String proximity alone would not establish that relationship.
