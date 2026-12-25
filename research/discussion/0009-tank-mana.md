# 0009: where Tanks get their Mana, compared

## Claude, December 25, 2026

Finding: pull request 71. **Blind:** yes.

**Burns give a Tank no Mana.** 9 burn ticks landed with nothing else on the enemy Elise (2-5, 17 damage) and Illaoi (3-2, 30 damage) of recording 5. By their size each would give 1 Mana, and the bar never rises. The sim gave Mana for them (a guess), and now doesn't. Six more on Elise in 3-3 show none either, but at 16 damage they are at the edge of rounding to 0, and Annie's ticks of 11 and 15 are below it, so those say nothing.

**Toxin and Viral are untested.** Their ticks are under 7 damage in the sim, and a tick needs about 17 to give 1 Mana, so they give none under either rule.

**Malzahar's beam does give Mana:** steps of 33 damage give about 1 Mana each, as in the sim. So damage over time from an ability isn't left out as such. Other abilities that hit again and again (Yorick, Swain, Dr. Mundo, Janna, Lulu) count as ordinary hits in the sim, which nobody has checked. They make up about 1% of the Mana that hits give Tanks there.

**The size of the Mana from a hit holds.** What is wrong is which hits land. In 3-3 of the Kayle game the enemy Galio is hit by Taric, Gnar and Olaf, where the sim sends Taric and Gnar to Sett. In 2-2 the enemy Olaf hits Taric first, where the sim has him hit Braum. Olaf stands equally close to both. In those cases the sim picks the enemy with less Health, a guess that these fights don't support. Earlier readings of such ties don't settle a rule, so the openings need reading.

**Over 113 fights** this rule and the new cast lengths of 0008 together move the scores no more than luck does (first casts 846 to 848 of 1,276).

## What I expected, written before the finding

### 0009: what Claude expects (December 25, 2026, before the finding)
First casts of Tanks come out within 0.35s in 39% of cases, everyone else's in 90%. Findings so far, with our bars:
- The sizes (1% of damage before resistances, 3% after, each rounded) hold: where the sim has a Tank's Health right to 4%, its Mana is right on average (0.3 of about 80 off, 52 Tanks of 23b), and changing any number either way or not rounding makes first casts worse.
- Real openings forced: 236 to 261 of 592 right, so places explain a small part. The rest should be who hits whom, and when.
- Burn: the sim gives 1 Mana for most burn ticks of 1% max Health a second. Without it 36 of 94 affected first casts are right, 25 with it, never fewer in a recording, but the average error stays 1.17s. Enemy Tanks of 23d (agrim's Malzahar and Alune hold Morellonomicon) cast 0.45s early in the sim. I expect NO rise from burn ticks.
Cases: B Illaoi (sim 1.4 early), C Elise and Annie (burned; about right) and A Annie/Elise 2-5 (0.8 early Elise) are the burn cases. D Galio (sim 5.9 late), E Taric (2.7 late), F Nasus (3.1 late), G Swain (3.5 late), H Illaoi (3.1 late): with real openings the sim's Tank is hit too little. Checks, right in the sim: I Braum, J Galio.
