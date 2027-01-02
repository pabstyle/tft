# What the TFT client records about movement and targeting

Codex, January 2, 2027 (Sydney). This is a **non-blind review**. I had read the [movement assumptions](../../sim/OLD_GUESSES.md), the simulator code and the [two-Tank analysis](2026-12-29-two-tied-tanks.md) before inspecting the client metadata. This adds no judged cases and changes no rule.

**The clearest pattern concerns upgrades.** In 24 of 25 cases where a previous combat cue distinguished two purchased copies, the two-star cue used the actor name from that combat cue. The first purchase matched 20 of those 25. These are audio observations from a selected sample. They tell us which name the client used, leaving the server's choice of surviving copy and any ordering value unverified.

**The two Swain–Illaoi exceptions in game 18 remain open.** Swain's earlier victory cue and upgrade cue named different actors. Both Swains were acquired before Illaoi. The client declares a fielded-time comparator and separate checks for saved targets and paths. The records do not show whether basic attacks call the comparator, what “fielded” measures or how long paths last.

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

### Which records could carry an order?

I followed parent references for the default objects as well as the methods. The distinction matters because a component on a champion definition could be shared by every copy.

| What the table shows | What it tells us to check |
|---|---|
| `Default__TFTChampionData` has subobjects named `IdentifierComponent`, `ChampionPlacementComponent`, `HistoryDataComponent` and `MergeAttributeRulesComponent`. | These names belong to the champion data object. None by itself establishes a clock or purchase index for each copy. |
| `Default__TFTActorSubsystem` has an `ActorPool` subobject. The module declares `TFTActorPoolHandle`, `TFTActorPoolLifecycleRecord`, `TFTActorPoolReadyList`, `TFTActorHandleObserver` and `ETFTActorHandleResolutionState`. | A client actor could be reused. `TFTActor.GetActorId`, an actor handle and a name printed by the audio system are three possible identifiers. Their equivalence is unverified. |
| `TFTActorMergeDelegate__DelegateSignature`, `TFTActorMergeAttributeCombineRules`, `TFTArmySubsystem.RequestStarUpSettle` and `TFTItemHolderComponent.HandleOwnerMergedInto` | A merge can involve an existing owner. We cannot tell which attributes transfer, whether order is among them or which copy survives. |
| `TFTArmyActorContainer`, `TFTArmyCombatRoundHistory`, `TFTFieldedCharacterRecord`, `TFTArmyActorRecord` and `TFTCombatActor` | Army membership, past deployment, match recording and combat have separate representations. We have no field layout or iteration order for these records. |
| `TFTActor.GetCloneSourceHandle`, `TFTArmy.AddActorClone`, `DeployArmy` and `TFTCombatSubsystem.AddActorToCombat` | A combat actor can have a source. We do not know which units are cloned in ordinary fights or whether a clone inherits an order. |

The command subsystem declares separate purchase, field, move and sell operations. Livestats also names separate events for champion creation, purchase, placement, sale, star-level change and transformation. I found no corresponding event payloads in the retained logs. The name `TFTLivestatsChampionId` alone cannot tell us whether two copies get different IDs.

### How targets might be selected

`TFTTargetSubsystem` declares `PartitionTargetData` and `SelectBestNTargetData`. `TFTTargetLibrary` declares `SortTargetData` and `GetFirstActorFromTargetData`. There are also separate rules to shuffle, pick the first N and sort by fielded time. A tie could depend on the order in which candidates entered the list, an explicit comparator or a later selection step. The metadata gives no sequence of calls or guarantee that equal candidates retain their input order.

Line 9586 of the December 29 log, earlier in the same client session as game 18, says the network system generated a descriptor for `TFTTargetData` with custom serialization. That confirms the client handled this type. The line contains no targets, field values or decision trace.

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

The [recording notes](2026-12-29-two-tied-tanks.md) put the first Swain off the board at 14:13 and the second on at 17:10. The earlier victory and later upgrade use different Swain names, consistent with that substitution. Illaoi's victory at line 16718 and upgrade at line 18260 both use `2147204329`. Even if the upgraded actor kept its own purchase order, Swain's second copy still preceded Illaoi's first. That leaves the reversal unexplained.

In agrim's judgments, Illaoi was attacked in 3-1 and 3-3, then Swain in 4-6 and 5-2. The two Tanks also swapped sides. The log supplies no fielded-time value or targeting decision that explains the reversal. The earlier [test game](2026-12-29-two-tied-tanks.md) already challenges a simple “most recently placed” explanation.

### Why an actor name cannot identify a unit for the whole match

`DA_Swain19` identifies a champion definition. `TFTCharacter_2147212005` distinguishes a client actor in these events. The separately declared `TFTActorHandle` has no verified mapping to that suffix.

In game 18, **three actor names appeared with different champions**. Two of them changed within seconds of the same Braum upgrade.

| UTC on December 29 | Log line | Voice event | Actor suffix |
|---|---:|---|---|
| 06:19:08.256 | 19314 | Braum purchase, blocked | `2147094243` |
| 06:20:09.605 | 19415 | Braum purchase | `2147089327` |
| 06:20:15.345 | 19421 | Braum purchase | `2147089099` |
| 06:20:15.444 | 19423 | Braum reaches two stars | `2147094243` |
| 06:20:29.492 | 19457 | Olaf spell | `2147089327` |
| 06:20:30.976 | 19461 | Gnar spell | `2147089099` |

The first name of the three appears on the upgrade. The other two appear on spells by different champions 14 and 16 seconds later. This fits a pool reusing two actors released by a merge. There is no release event in the log, so reassignment or the audio system's choice of actor could also explain it. Across the 11 matches, **19 distinct combinations of match and actor name** appeared with multiple champions.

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

### Which actor name appears on an upgrade?

For each upgrade I looked back within the same match and champion. I used exact actor names, included blocked cues and kept all earlier purchases, even if a copy may have been sold. These rows overlap.

| Comparison | Result |
|---|---|
| 112 two-star cues | 108 had a previous purchase cue for the champion. In 93 the upgrade name matched a purchase name. |
| 98 two-star cues within 100 ms after a purchase of that champion | 0 used the most recent purchase name. 87 used an earlier purchase name. The other 11 had no purchase match. |
| 14 three-star cues | 13 had a preceding two-star cue for the champion. All 13 used the name on its first recorded two-star cue. |

To compare copies, I kept only the first two-star cue for each champion in each match. Of 83 such cues, 53 followed exactly three recorded purchases of that champion. The upgrade matched the first purchase **47** times, the second **5** times, the third **0** times and none of them **once**. Missing purchases, grants and sales mean that three cues do not guarantee three owned copies.

For those 53, I took the last earlier spell or combat-victory cue for the same champion. In 25 cases it named one of the first two purchases. Which name best predicted the upgrade in those same cases?

| Name used to predict the upgrade | Matches |
|---|---:|
| First purchase | 20/25 |
| Most recent spell or combat victory | 24/25 |

The two predictions differed only six times. The combat cue matched in five (Annie, Lillia, Pyke, Kayle and Kai'Sa). In the sixth, Zoe on December 30, the victory cue used the second purchase name and the upgrade used the first. Restricting the comparison to combat cues **after** the second purchase leaves 15/16 matches for the combat cue and 11/16 for first purchase.

This is a retrospective association. A spell can come from another player's copy, and the last actor heard may have left the board. The **24/25 measures agreement between audio cues**. It does not show that the game chooses a survivor by combat activity or transfers a targeting priority.

## What the existing target judgments distinguish

I compared the [75 melee ties](../../vod-fights/two_tank_ties.json) from games 17, 18, 19 and 21 with the recorded acquisition times and the logs. The right side is from the owner's perspective.

| Choose the Tank that… | Matches | How I counted |
|---|---:|---|
| was first acquired later, counting sold copies | 73/75 | Use `first_bought_and_sold` when present, then `first_owned` otherwise. |
| was first acquired later among copies that stayed | 72/75 | Use `first_owned` alone. Only game 19, 6-1, Braum over Swain, changes. |
| had the later first purchase cue | 56/60 | Compare first logged cues anywhere in that match. In 15 ties at least one champion had no purchase cue. |
| stood further right | 40/75 | Compare the two starting columns. |

The 75 observations cover **27 unordered champion pairs counted separately by game**. Only game 18's Swain and Illaoi reverse, twice each way. Even choosing the winner of every pair with hindsight, a fixed preference within a game can score at most 73/75. Repeated fights involving the same pair give much less independent evidence than 75 new pairings would.

Two cautions about the clocks matter here. In game 19, an Illaoi victory at line 21780 precedes Sett's purchase at 21813 and Illaoi's first purchase cue at 21907. The audio order misses earlier ownership. In game 21, Taric returned from the bench after 2-2, yet Elise was attacked in all four subsequent ties against him, on both sides. A rule preferring the most recent return fails that comparison.

### An older case outside the 75

In game 15, [judgment 122](../../vod-fights/first_targets_chosen.json) records Annie attacking Taric at A14 over Ekko at A15 in [3-5](../../vod-fights/blind_2026-12-26/3-5.json). Both Tanks had one star and no items. The recording shows the first damage on Taric at about 14:32.8.

The [acquisition notes](../findings/0014-boards-of-two-new-games.md) and a spot check show Taric present by 00:03, Ekko granted at about 01:35.5, the original Taric gone by 01:52.5 and later spare Tarics gone by 07:44. Another Taric was bought around 09:20.5 and fielded. Counting from the first time each champion was owned predicts Ekko. Counting from the later Taric copy or his return predicts Taric. The opening Taric's source is unknown and Ekko was a grant, so this does not settle a rule specific to shop purchases.

## Can a walker use a teammate's vacated hex?

The default character has separate grid and movement components. The metadata names `TFTGridOccupantContainer`, `TFTGridOccupantInstance`, `TFTGridPathData`, `TFTMovementModeParams_Path` and `TFTMovementInstanceContainer`. The grid subsystem distinguishes the previous slot and last valid slot, and can reset a location to the current coordinate. The targeting component declares `IsPathingInfoValid` separately from `IsTargetActorValid`. A unit could retain a target while replacing its route. None of these entries specifies when a hex becomes available.

I screened the six December 23–24 `routes_first_5s.csv` files, covering 114 rounds with starting boards. I used positions marked `seen` from 0 through 1 second with fit at most 0.12 or blank. I counted a centre within 0.25 hex of a reading, collapsed consecutive repeats and required a centre at time zero followed by two adjacent steps ending away from the start.

- Of 282 qualifying tracks, 25 ended the second step in another tracked unit's starting hex.
- In 24, a teammate had already been observed at an adjacent centre before the walker reached that hex. The remaining case lacked that evidence. Radii of 0.20 and 0.30 also gave 24, from 282 and 284 qualifying tracks respectively.
- In game 14, [round 6-5](../../vod-fights/blind_2026-12-24b/6-5.json), the [route readings](../../vod-fights/blind_2026-12-24b/routes_first_5s.csv) put Smeech at A23, A22 and A12 at 0.0, 0.3 and 0.7 seconds. Olaf started at A12 and was near the next centre at 0.3 seconds. I checked this example against the recording starting at 35:33.73. Other units also moved.

This rules out treating every initially occupied hex as unavailable throughout both steps. The observations fit replanning, a route that anticipates a departure or a decision made after the hex cleared. I found no clean example with a stationary target, a newly opened shorter route and the old route still legal.

## What would distinguish the hypotheses?

1. **Saved path versus a fresh route.** Find a walker with one clear route when it sets off. After one step, a blocker should leave and open a strictly shorter route while the old route stays legal. Keep the target still and the next two hexes uncontested. Record the next step and the moment the blocker leaves. A blocked old route would let both explanations predict a change.
2. **Fielded time versus acquisition order.** Keep two upgraded Tanks on the same hexes for repeated ties. Change which one sat out the previous fight, while keeping purchase order fixed. In a separate comparison swap sides only. Write down the predictions before judging new footage. Even a successful comparison would leave the comparator's use in basic attacks unresolved.
3. **Champion history versus copy history.** Extend the [duplicate-copy test](2026-12-29-two-tied-tanks.md) by swapping back. Buy A₁, then B, then A₂. Field A₁ before B and leave A₂ on the bench for the first comparison. Keep B in place, use the same hex for both copies of A and keep everyone at one star. Keep the other copy on the bench after each swap. Compare only otherwise equivalent ties.

| If the later event wins | A₁ versus B | Substitute A₂ | Return A₁ |
|---|---|---|---|
| First acquisition of each champion | B | B | B |
| Acquisition of the copy on the board | B | A₂ | B |
| Most recent placement | B | A₂ | A₁ |

Judge the choices before looking at the audio names. The return distinguishes the last two predictions even if both choose A₂ on the swap.

## How to check the metadata

The inspected executable was `TFTClient-Win64-Shipping.exe` build `19.2.0.6202275`. Game 18 logged `19.2.0.6179554` at line 334. Lines 4–7 show that session mounted the global container. I have no hash from that session to establish that its contents were identical.

The installed `global.ucas` was 4,988,560 bytes, SHA-256 `9620e63ab305af1e580e8704b059e5b3869d6418e3e1a65186c9ce04f9426c14`. A read-only local parser decoded 66,489 names and 74,911 script object records. All name indices resolved, and all non-root records resolved to a parent. REA's `inspect_file_strings` independently returned the following names at these zero-based decimal byte offsets. The offsets apply only to this file.

| Name | Name offset | Object record offset |
|---|---:|---:|
| `ActorPool` under `Default__TFTActorSubsystem` | 2211579 | 4471244 |
| `ETFTActorHandleResolutionState` | 2211842 | 4471564 |
| `TFTActorPoolLifecycleRecord` | 2213161 | 4473516 |
| `TFTArmyActorContainer` | 2226473 | 4492236 |
| `TFTArmyCombatRoundHistory` | 2227537 | 4493804 |
| `GetLastFieldedCharacterRecords` | 2229114 | 4496108 |
| `MergeAttributeRulesComponent` under `Default__TFTChampionData` | 2253381 | 4528332 |
| `TFTCombatActor` | 2274408 | 4557740 |
| `GetAttackRangeWorldSpace` | 2275032 | 4558636 |
| `GetPathDataHexRange` | 2308917 | 4601868 |
| `GetPathDataWorldSpaceRange` | 2308936 | 4601900 |
| `TFTGridOccupantInstance` | 2309487 | 4603020 |
| `TFTGridPathData` | 2309510 | 4603052 |
| `HandleOwnerMergedInto` | 2333713 | 4635180 |
| `TFTArmyActorRecord` | 2357725 | 4667852 |
| `OnRep_Remote` | 2382759 | 4695148 |
| `TFTMovementModeParams_Path` | 2383852 | 4696364 |
| `TFTAutoAttackTargetRule` | 2459630 | 4798956 |
| `TFTSortByFieldedTimeTargetRule` | 2461767 | 4803084 |
| `IsPathingInfoValid` | 2462419 | 4804204 |
| `GetNextSavedPathNodeForActor` | 2463445 | 4805836 |
| `SelectBestNTargetData` | 2463615 | 4806156 |

The name bytes are packed together. For this file the two-byte name headers begin at 531928 and the names at 664906. The object count is at 2591400, followed by 32-byte records. Read the low 30 bits of the first little-endian word as the name index. Match the eight parent bytes at offset 16 in a record to the eight ID bytes at offset 8 in another record. For example, the comparator at 4803148 resolves to the fielded-time rule at 4803084. String proximity alone would not establish that relationship.

### Local REA references

The following evidence ID prefixes identify the local REA checks. The byte offsets above and game 18 log lines are the reproducible references for anyone with the same files.

| Check | Evidence ID prefixes |
|---|---|
| Actor handles, pool and merge notification | `ev_92242f451d`, `ev_d737ae3c7f`, `ev_e7b8ce1528` |
| Target data descriptor and fielded-time sort | `ev_5a74bb2d54`, `ev_a21f1a393` |
| Swain and Illaoi victory and upgrade cues | `ev_ffad18c40a`, `ev_2a14b81b97`, `ev_37a3481e7c`, `ev_e3ab0b62b3` |
| Braum purchase and upgrade cues, then Olaf and Gnar spells | `ev_bf1ae2595d`, `ev_bdb32fab82` |
| Occupancy, saved path and validity checks | `ev_5152762768`, `ev_b7d175918a`, `ev_270720567c` |
