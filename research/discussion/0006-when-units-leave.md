# 0006: when units leave the fight, compared

## Claude, December 25, 2026

Finding: pull request 73. **Blind:** yes.

**Ten of the 17 doubtful deaths were wrong by more than a second.** Our reader takes the last moment it saw a bar for the death, so a unit whose bar goes behind others "dies" there.

| Unit | Ours | Codex |
|---|---|---|
| Camille, 4-2 of recording 2 | 10.9 | 15.9 |
| Ashe, 5-5 of 3 | 26.7 | 16.6 |
| K'Sante, 5-6 of 3 | 14.4 | 15.6 |
| Jax, 6-2 of 3 | 6.1 | lives |
| Nunu, 6-5 of 3 | 17.0 | lives |
| Ekko, 6-5 of 3 | 19.0 | 25.8 |
| Leona, 5-1 of 4 | 3.4 | 13.7 |
| Renekton, 5-6 of 4 | 3.1 | 21.0 |
| Jinx, 6-3 of 5 | 12.6 | 16.9 |
| Smeech, 6-6 of 14 | 16.7 | 15.2 |

Nunu in 6-2 of recording 3, whose death we didn't know, lives too. The other seven are within 0.4s: Syndra, Leona (5-6 and 6-5), Graves, Nunu (5-1), Miss Fortune and Nasus.

**All ten checks agree** within 0.2s. They were picked because nothing about them looked wrong. Ten out of ten still leaves room for about one wrong death in four, so the rest of our 885 deaths aren't proven, but there is no sign that they are bad in general.

**Casts:** where we had a cast at all, the times agree within 0.1s, except two of ours that weren't real (Dr. Mundo at 16.2 in 6-2, Nunu at 9.8 in 5-1). Besides those after a wrong death, ours missed one of Locke's, two of Syndra's, all four of Smeech's and Nunu's first in 5-1.

**What I had wrong:** I expected Leona in 5-6 and Nunu in 5-1 to live much longer because their damage kept rising. It rises after a real death too, probably from burns and hits still in flight. A late rise is a reason to look, not proof.

**Used for:** the RESULTS.md of five recordings are corrected. Nine more doubtful deaths that Codex didn't read are marked ? and no longer count when the sim is scored. The sim itself doesn't change. Its scores hardly move either (time of death 367 of 885 before, 362 of 874 after), so the bad deaths weren't what makes the sim look wrong.

## What I expected, written before the finding

### 0006: what Claude expects (written December 25, 2026, before the finding)

Our recorded death is "the last moment a bar was seen", so a covered bar counts as a death, and casts after it were cut. The doubtful cases were picked without the sim: the damage panel rises at least twice after the death and still rises 3s after it, or the bar was last seen with over 50% Health (23b only, where Health is in git). One exception: Renekton in 23c 5-6 was noticed because the sim keeps him alive, and then his own totals (9144 damage, 4921 blocked) turned out not to fit a death at 3.1s.

| Fight | Doubtful (our death time, why) | Checks (our death time) |
|---|---|---|
| 23 4-2 | b Camille 10.9 (1370 damage after, until 15.2) | a Illaoi 16.1 |
| 23b 5-5 | b Syndra 16.9 (68% at 16.5), b Ashe 26.7 (85% at 21.0) | b Taric 8.7 |
| 23b 5-6 | a Leona 8.5 (hits until 15.0), b K'Sante 14.4 (58% at 14.0) | a Gragas 11.3 |
| 23b 6-2 | a Jax 6.1 (94% or more at 6.0), a Nunu lost at 6.1 | a Dr. Mundo 16.2 |
| 23b 6-5 | a Nunu 17.0 (hits until 25.7), a Leona 18.8 (until 25.0), b Ekko 19.0 (until 25.5), b Graves 14.4 (63% at 14.0) | a Galio 18.0 |
| 23c 5-1 | b Leona 3.4 (577 damage after, until 13.2), b Nunu 13.7 (until 20.0) | b Vi 9.2, a Elise 11.9 |
| 23c 5-6 | b Renekton 3.1 | a Shyvana 19.0 |
| 23d 6-3 | b Jinx 12.6 (2456 damage after, until 17.0), b Miss Fortune 13.7 (small hits until 25.1) | a Rell 9.2 |
| 24b 6-6 | b Nasus 12.9 (787 at 15.3), b Smeech 16.7 (small hits until 20.7) | a Locke 16.5 |

Expected:
- Much later than our time: Leona and Nunu in 5-1, Renekton, Ekko and Nunu in 6-5, Jax in 6-2, Leona in 5-6. Sure of Leona 5-1 and Renekton, less sure of the others.
- Late small hits can be burns or other lasting effects, so Smeech, Nasus and Miss Fortune may really be dead when we said. A single large rise after an unread stretch can be an older hit.
- A drop from 50 to 70% to nothing within half a second is possible from one ability: Syndra, K'Sante and Graves may be right.
- Checks: within 0.3s of our time.
- If most of the doubtful ones are wrong, every recorded death needs the same check, starting with recordings 3 to 5, which were read before the guide said to look at a still for deaths above 15% Health.
