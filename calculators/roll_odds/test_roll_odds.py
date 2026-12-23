"""Run: python3 test_roll_odds.py   (about a minute; add a trial count to change it)

Checks the exact maths against hand-worked cases and against a separate simulation
that plays out real bags of champions, one copy at a time.
"""
import math
import random
import sys
import unittest

from roll_odds import find, load, roll_odds, shop_hits, tier

TRIALS = int(sys.argv.pop()) if len(sys.argv) > 1 and sys.argv[-1].isdigit() else 20000


def simulate(champion, level, gold, want, owned=0, taken=0, held=None, unlocked=(), faded=(),
             just_unlocked=False, keep_gold=0, free_rolls=0, trials=TRIALS, seed=1):
    """Shares nothing with roll_odds.py except the data and the name lookup."""
    rng = random.Random(seed)
    rules, champions, _ = load()
    me = find(champion)
    odds = rules["shop_odds_percent_by_level"][str(level)]
    out = {find(n)["id"]: k for n, k in (held or {}).items()}
    fade = {find(n)["id"] for n in faded}
    seen = {find(n)["id"] for n in unlocked} | fade | {me["id"]}
    base = {}
    for c in champions:
        if c["unlock"] is None or c["id"] in seen:
            n = c["copies_in_pool"] - out.get(c["id"], 0)
            base.setdefault(tier(c["cost"]), {})[c["id"]] = n - (owned + taken if c is me else 0)
    wins = 0
    for _ in range(trials):
        cash, have, free, sure = gold, owned, free_rolls, just_unlocked
        while have < want:
            after = cash - (0 if free else 2)
            if after - keep_gold < me["cost"]:
                break
            free, cash = max(free - 1, 0), after
            bags = {t: dict(b) for t, b in base.items()}
            bags[tier(me["cost"])][me["id"]] -= have - owned
            shop = []
            if sure:
                bags[tier(me["cost"])][me["id"]] -= 1
                shop, sure = [me["id"]], False
            while len(shop) < 5:
                t = rng.choices(range(1, 6), odds)[0]
                bag = bags[t]
                w = [n * (0.2 if c in fade and not (c == me["id"] and have) else 1) for c, n in bag.items()]
                pick = rng.choices(list(bag), w)[0]
                bag[pick] -= 1
                shop.append(pick)
            for c in shop:
                if c == me["id"] and have < want and cash - me["cost"] >= keep_gold:
                    cash -= me["cost"]
                    have += 1
        wins += have >= want
    return wins / trials


class HandWorked(unittest.TestCase):
    def test_one_shop_4_cost(self):
        # Level 8, fresh pool: 13 four-costs without an unlock, 10 copies each.
        # First slot is 30% x 10/130. One free shop and 4 gold is one look at 5 slots.
        self.assertAlmostEqual(0.3 * 10 / 130, 0.0230769, 6)
        first_only = shop_hits(0.3, 10, 120)
        # Slots are identical on average, so the mean is exactly 5 x the first slot
        self.assertAlmostEqual(sum(k * p for k, p in enumerate(first_only)), 5 * 0.3 * 10 / 130, 12)

    def test_no_rivals_is_binomial(self):
        got = shop_hits(0.25, 100, 0)
        for k in range(6):
            self.assertAlmostEqual(got[k], math.comb(5, k) * 0.25**k * 0.75**(5 - k), 12)

    def test_certain_cost_is_hypergeometric(self):
        got = shop_hits(1.0, 30, 390)  # level 1: every slot is a 1-cost
        for k in range(6):
            self.assertAlmostEqual(got[k], math.comb(30, k) * math.comb(390, 5 - k) / math.comb(420, 5), 12)

    def test_single_copy_over_rolls(self):
        # Wanting 1 copy, every shop is the same, so it is 1 - miss^rolls. 24 gold = 10 rolls + 4 to buy.
        r = roll_odds("Jhin", 8, 24, copies=1)
        self.assertAlmostEqual(r["chance"], 1 - (1 - r["chance_to_see_one_per_shop"]) ** 10, 12)


class Behaviour(unittest.TestCase):
    def test_edges(self):
        self.assertEqual(roll_odds("Jhin", 8, 0, owned=3)["chance"], 1)
        self.assertEqual(roll_odds("Jhin", 8, 5)["chance"], 0)
        self.assertEqual(roll_odds("Jhin", 4, 100)["chance"], 0)
        self.assertEqual(roll_odds("Jhin", 8, 500, stars=3, taken=2)["chance"], 0)
        self.assertAlmostEqual(roll_odds("Pyke", 8, 7, stars=1, just_unlocked=True)["chance"], 1, 12)

    def test_two_methods_agree_and_curve_rises(self):
        for args in (dict(champion="Jhin", level=8, gold=61, taken=2), dict(champion="Olaf", level=5, gold=50, stars=3, owned=4),
                     dict(champion="Sona", level=10, gold=80, free_rolls=3), dict(champion="Pyke", level=9, gold=90, faded=["Pyke"])):
            r = roll_odds(**args)
            c = r["chance_by_gold"]
            self.assertAlmostEqual(r["chance"], c[args["gold"]], 10)
            self.assertAlmostEqual(sum(r["final_copies"].values()), 1, 10)
            self.assertTrue(all(b >= a - 1e-12 for a, b in zip(c, c[1:])))

    def test_directions(self):
        base = roll_odds("Jhin", 8, 50)["chance"]
        self.assertLess(roll_odds("Jhin", 8, 50, taken=3)["chance"], base)
        self.assertLess(roll_odds("Jhin", 8, 50, unlocked=["Yasuo"])["chance"], base)
        self.assertGreater(roll_odds("Jhin", 8, 50, held={"Ahri": 6, "Yone": 5})["chance"], base)
        # A rival's copies of a champion you haven't unlocked change nothing for you
        self.assertEqual(roll_odds("Jhin", 8, 50, held={"Yasuo": 6})["chance"], base)
        self.assertEqual(roll_odds("Jhin", 8, 50, held={"Ahri": 6})["chance"], roll_odds("Jhin", 8, 50, tier_taken=6)["chance"])

    def test_bad_input(self):
        for args in (("Akali", 8, 50), ("Nobody", 8, 50), ("Jhin", 12, 50), ("Jhin", 8, -1), ("Jhin", 8, 50.5)):
            self.assertRaises(ValueError, roll_odds, *args)
        self.assertRaises(ValueError, roll_odds, "Jhin", 8, 50, owned=6, taken=5)
        self.assertRaises(ValueError, roll_odds, "Jhin", 8, 50, faded=["Ahri"])


class Simulation(unittest.TestCase):
    CASES = [
        ("Jhin", 8, 50, 3, dict(owned=1, taken=3)),
        ("Jhin", 8, 60, 3, dict(held={"Ahri": 7, "Yone": 5, "Mel": 6, "Yasuo": 8}, unlocked=["Zac"])),
        ("Olaf", 5, 50, 9, dict(owned=5, taken=4)),
        ("Senna", 7, 70, 9, dict(owned=5, keep_gold=10)),
        ("Dr. Mundo", 9, 60, 3, dict(owned=1, unlocked=["Pyke", "Sona"], faded=["Teemo"])),
        ("Pyke", 9, 80, 3, dict(faded=["Pyke"])),
        ("Pyke", 8, 40, 2, dict(just_unlocked=True, free_rolls=4)),
        ("Sona", 10, 70, 3, dict(owned=1)),
        ("Jhin", 11, 40, 3, dict(free_rolls=6, taken=6)),
    ]

    def test_matches(self):
        for name, level, gold, want, kw in self.CASES:
            with self.subTest(name=name, level=level, **kw):
                exact = roll_odds(name, level, gold, copies=want, **kw)["chance"]
                sim = simulate(name, level, gold, want, **kw)
                error = math.sqrt(exact * (1 - exact) / TRIALS)
                print(f"  {name:10} L{level} {gold}g to {want}: exact {exact:6.2%}  simulated {sim:6.2%}  "
                      f"({abs(sim - exact) / error:.1f} standard errors)")
                self.assertLess(abs(sim - exact), 4 * error)


if __name__ == "__main__":
    unittest.main()
