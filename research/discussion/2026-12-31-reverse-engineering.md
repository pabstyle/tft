# Can AI reverse engineering help build the sim?

agrim asked on December 31, 2026. This was desk research: nothing on agrim's computer or in the game client was opened, and the sim is unchanged. Everything below is a lead, not evidence for a rule.

**Answer: work from recordings, and don't take the client apart.** The fight rules are probably not in the client, and Riot's terms forbid it.

## Where fights run

- Riot's [2023 slides](https://media.gdcvault.com/gdc2023/Slides/Simulating++Teamfight+Tactics_Cao_Ran.pdf) speak of the "TFT game server". Riot's own AI team wrote a separate Python game to train on, instead of using that server.
- Riot's [bug blog](https://technology.riotgames.com/node/126) says the game server loads the scripts and numbers on the old engine.
- Inferred: fights are worked out on the server, and the client shows them. No source was found that says so outright, or that covers the Unreal version. Whether server code was left in the client isn't known.

## The terms

Riot's [terms](https://www.riotgames.com/en/terms-of-service?tab=t.0) (3.1) list "reverse engineer, decompile, derive source code from" as prohibited. 7.1 also bars programs that read the game's memory or intercept its traffic. What agrim's account would risk in practice wasn't found.

## Leads from public files

**Off limits since January 2, 2027: don't use or test either lead.** agrim pointed out that these were judged more softly than decompiling the client. The first comes from unpacked game files, and the second probably does. Where MetaTFT gets its numbers is the same question, still open, to settle before anything goes public.

**1. The order of a fight's opening.** The old engine's public files (CommunityDragon, `map22.bin.json`, build 16.24) hold these times. Build 15.24 has the same.

| Name in the file | Seconds |
|---|---|
| CombatInitUnitMovementStart | 0.20 |
| CombatInitPreMeleeTargeting | 0.25 |
| CombatInitRangedTargeting | 0.30 |
| CombatInitMeleeTargeting | 0.35 |
| CombatInitPostRangedTargeting | 0.40 |
| CombatInitUnitMovementEnd | 0.70 |

Read by their names, ranged units pick a target 0.05s before melee units. What each one does is a guess, and the public files have no Set 19 champions, so nothing shows that the Unreal version kept them.

**2. Attack launch times.** [tft-fight-lab](https://github.com/vitalogism/tft-fight-lab), a public Set 19 sim, lists an attack launch time for 77 of its 94 champions. It doesn't say where they come from. The attack lengths beside them are whole thirtieths of a second for 72 of 77, which looks like animation data. Of the 27 champions with our own measured wind-up, 18 of ours are 0 to 0.09s longer than its time, and 20 are within 0.1s. The far ones are Amumu, Olaf, Kai'Sa, Vi, Malzahar, Elise and Lux. The repository has no licence, so its file isn't copied here.

## Other sims

None of the four that were read gives a source or a test for its targeting.

| Sim | Targeting in the code that can be read |
|---|---|
| [tft-fight-lab](https://github.com/vitalogism/tft-fight-lab) | Nearest, ties at random, in its backup engine. Its main engine is only published compiled, and wasn't run |
| [jcc-simulator](https://github.com/Bird-2006/jcc-simulator) | Nearest, ties at random. Its README says it isn't calibrated on real fights |
| [teamfight-simulator](https://github.com/tacticians-academy/teamfight-simulator) (Set 6) | Nearest in a straight line |
| [teamfight-tactics-reverse-engineer](https://github.com/aboubacs/teamfight-tactics-reverse-engineer) (Sets 4.5 and 5) | Nearest in a straight line, and units act in a random order each tick, so a contested hex goes to whoever happens to act first |

"Closest, whatever the role" allows 149 of agrim's 169 judged openings. The rule read from agrim's answers allows all 169.

The last one calls itself a "complete reverse engineering" with "100% behavior" fidelity as its goal. It is a rewrite of how the game behaved in 2021, not recovered code, and shows no test. Its random contests don't match agrim's judged ones, where the unit in the row nearer the middle won 37 of 37, though the engine has changed since.

## REA, the tool agrim had in mind

agrim asked about "a program that could basically reverse engineer anything". That is most likely [REA](https://github.com/morluto/rea), Reverse Engineer Anything. It lets an AI agent drive decompilers such as Ghidra.

- It gives back readable approximations of the code in the program it is pointed at, [not the original source](https://piyushai.com/rea-reverse-engineer-anything-github-explained/).
- It can't return code that isn't in the program. Unreal lets a game leave its server code out of the client ([forum](https://forums.unrealengine.com/t/whats-the-difference-between-ue-server-and-with-server-code/124652)), and [one person who took League apart](https://medium.com/@libaration/reversing-league-of-legends-ffc68f125f55) wrote that "almost everything meaningful is handled server-side". Whether TFT's Unreal client leaves it out isn't known, and finding out would mean decompiling it.
- Its README limits it to software you own or may examine. Riot's terms say no for TFT.

**The useful version is to reverse engineer the behaviour.** Write every idea for a rule as code, drop those that miss a judged case, and work out the board on which the survivors disagree most. Published work has models [infer a game's rules from recorded play](https://arxiv.org/abs/2602.00190), on simple games. Contested hexes and whom a unit walks to are the places to try it. Two tied Tanks aren't: rules of up to 3 steps from 44 features were already searched there.

## Next

- Nothing from the two leads. Wind-ups and opening order come from recordings only.
- Before anything goes public: settle where the game numbers come from, and ask Riot about the "games and apps" line in its [fan policy](https://www.riotgames.com/en/legal).
