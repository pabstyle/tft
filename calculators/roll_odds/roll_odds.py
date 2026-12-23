"""Chance of hitting a champion while rolling, worked out exactly (no simulation).

From code:   from roll_odds import roll_odds; roll_odds("Jhin", level=8, gold=50, owned=1)
From a shell: python3 roll_odds.py Jhin --level 8 --gold 50 --owned 1

How a shop works here: each of the 5 slots picks a cost from the level's odds, then
one copy at random from what is left of that cost. Copies already in the shop
can't be drawn again. You buy every copy you see and can afford, until you have enough.
"""
import argparse
import json
import re
from functools import lru_cache
from pathlib import Path

DATA = Path(__file__).resolve().parents[2] / "game-data" / "data"
SLOTS = 5
STAR_COPIES = {1: 1, 2: 3, 3: 9}
FADED_RATE = 0.2  # Riot's 19.1 notes: lowest rate for an unlocked champion you don't hold
CURVE_MAX = 300


@lru_cache(maxsize=None)
def load():
    rules = json.loads((DATA / "rules.json").read_text())["calculator_values"]
    champions = json.loads((DATA / "champions.json").read_text())
    patch = json.loads((DATA / "report.json").read_text()).get("patch")
    return rules, champions, patch


def _key(name):
    return re.sub(r"[^a-z0-9]", "", name.lower())


def find(name):
    """One champion from a name or id. An unclear name is an error, never a guess."""
    champions = load()[1]
    key = _key(name)
    exact = [c for c in champions if key in (_key(c["name"]), _key(c["id"]))]
    hits = exact or [c for c in champions if key and _key(c["name"]).startswith(key)]
    if len(hits) != 1:
        found = ", ".join(c["name"] for c in hits) or "nothing"
        raise ValueError(f"'{name}' matches {found}. Use a full champion name.")
    return hits[0]


def tier(cost):
    """7-costs count as Legendary, so they are taken to share the 5-cost slot odds."""
    return min(cost, 5)


def shop_hits(odds, target, others, rate=1.0, other_step=1.0, guaranteed=False):
    """[P(0 copies in one shop), P(1), ...]. target and others are copies left in the pool.

    rate scales how often the target is drawn. others is already scaled, and
    other_step is how much of it goes when one of them is drawn.
    """
    start = 1 if guaranteed and target > 0 else 0
    states = {(start, 0): 1.0}
    for _ in range(SLOTS - start):
        after = {}
        for (hit, other), p in states.items():
            t = max(target - hit, 0) * rate
            o = max(others - other * other_step, 0)
            p_hit = odds * t / (t + o) if t else 0.0
            p_other = odds * o / (t + o) if o else 0.0
            for state, q in (((hit + 1, other), p_hit), ((hit, other + 1), p_other),
                             ((hit, other), 1 - p_hit - p_other)):
                if q > 0:
                    after[state] = after.get(state, 0) + p * q
        states = after
    out = [0.0] * (SLOTS + 1)
    for (hit, _), p in states.items():
        out[hit] += p
    return out


def _count(value, label, low=0, high=None):
    if isinstance(value, bool) or not isinstance(value, int) or value < low or (high is not None and value > high):
        limit = f"from {low} to {high}" if high is not None else f"{low} or more"
        raise ValueError(f"{label} must be a whole number {limit}, not {value!r}")
    return value


def roll_odds(champion, level, gold, stars=2, copies=None, owned=0, taken=0, held=None,
              tier_taken=0, unlocked=(), faded=(), players_unlocked=None, just_unlocked=False,
              keep_gold=0, free_rolls=0):
    """Chance of reaching `stars` (or `copies` in total) of a champion by rolling now.

    gold              gold you have. keep_gold is the amount you won't go below.
    owned             copies you already have (a 2-star is 3)
    taken             copies of this champion other players hold
    held              {name: copies} of other champions out of the pool, yours included.
                      Other costs, and unlockables you haven't unlocked, are skipped.
    tier_taken        further copies of this cost that are out of the pool, names unknown
    unlocked          unlockable champions you have unlocked. They dilute their cost.
    faded             unlocked champions you hold no copy of and have been ignoring
    players_unlocked  how many players have the target unlocked, if you know
    just_unlocked     the target was unlocked and hasn't had its guaranteed shop yet
    free_rolls        free rerolls, including a new round's free shop
    """
    rules, champions, patch = load()
    unit = find(champion)
    cost, name = unit["cost"], unit["name"]
    group = tier(cost)
    row = rules["shop_odds_percent_by_level"]
    _count(level, "level", 1, max(int(k) for k in row))
    for value, label in ((gold, "gold"), (owned, "owned"), (taken, "taken"), (tier_taken, "tier_taken"),
                         (keep_gold, "keep_gold"), (free_rolls, "free_rolls")):
        _count(value, label)
    if stars not in STAR_COPIES:
        raise ValueError("stars must be 1, 2 or 3")
    want = _count(copies, "copies", 1) if copies is not None else STAR_COPIES[stars]
    pool = unit["copies_in_pool"]
    if owned + taken > pool:
        raise ValueError(f"{name} only has {pool} copies, but owned + taken is {owned + taken}")

    odds = row[str(level)][group - 1] / 100
    open_ids = {find(n)["id"] for n in unlocked}
    faded_ids = {find(n)["id"] for n in faded}
    for c in champions:
        if c["id"] in faded_ids and not c["unlock"]:
            raise ValueError(f"{c['name']} isn't an unlockable champion, so it can't be faded")
    open_ids |= faded_ids
    out = {}
    for other, n in (held or {}).items():
        c = find(other)
        if c["id"] == unit["id"]:
            raise ValueError(f"Put {name} copies in owned and taken, not in held")
        out[c["id"]] = _count(n, f"held[{other}]", 0, c["copies_in_pool"])

    # Everything else that shares the target's slot odds
    count = weight = squares = 0.0
    rivals = []
    for c in champions:
        if c["id"] == unit["id"] or tier(c["cost"]) != group or (c["unlock"] and c["id"] not in open_ids):
            continue
        left = c["copies_in_pool"] - out.get(c["id"], 0)
        rate = FADED_RATE if c["id"] in faded_ids else 1.0
        count, weight, squares = count + left, weight + left * rate, squares + left * rate * rate
        rivals.append(c["name"])
    if tier_taken > count:
        raise ValueError(f"tier_taken is {tier_taken}, but only {int(count)} other copies of that cost are left")
    step = squares / weight if weight else 1.0
    others = weight * (1 - tier_taken / count) if count else 0.0

    start_left = pool - taken  # what's left once your own copies are taken off is start_left - have
    target_faded = unit["id"] in faded_ids and owned == 0

    @lru_cache(maxsize=None)
    def hits(have, guaranteed=False):
        rate = FADED_RATE if target_faded and have == 0 else 1.0
        return shop_hits(odds, start_left - have, others, rate, step, guaranteed)

    budget = max(gold - keep_gold, 0)
    roll_cost = rules["reroll_gold"]

    # Forward: follow every (free rolls, gold, copies) you can be in until you stop
    live = {(free_rolls, budget, owned, just_unlocked): 1.0}
    done, rolls, spent = {}, 0.0, 0.0
    while live:
        after = {}
        for (free, g, have, sure), p in live.items():
            g_roll = g if free else g - roll_cost
            if have >= want or g_roll < cost:
                done[have] = done.get(have, 0) + p
                spent += p * (budget - g)
                continue
            rolls += p
            for k, q in enumerate(hits(have, sure)):
                if q:
                    buy = min(k, want - have, g_roll // cost)
                    state = (max(free - 1, 0), g_roll - buy * cost, have + buy, False)
                    after[state] = after.get(state, 0) + p * q
        live = after

    # Backward: the same chance for every amount of gold, for the curve
    @lru_cache(maxsize=None)
    def chance(free, g, have, sure):
        if have >= want:
            return 1.0
        g_roll = g if free else g - roll_cost
        if g_roll < cost:
            return 0.0
        return sum(q * chance(max(free - 1, 0), g_roll - min(k, want - have, g_roll // cost) * cost,
                              have + min(k, want - have, g_roll // cost), False)
                   for k, q in enumerate(hits(have, sure)) if q)

    curve = [chance(free_rolls, g, owned, just_unlocked) for g in range(CURVE_MAX + 1)]
    gold_for = {str(t): next((g for g, c in enumerate(curve) if c >= t / 100), None) for t in (50, 75, 90)}

    notes, upper_bound = [], False
    if unit["unlock"]:
        notes.append(f"{name} has to be unlocked first: {unit['unlock']}")
    if odds == 0:
        notes.append(f"{group}-costs don't appear at level {level}.")
    if want > start_left:
        notes.append(f"Only {start_left} copies aren't held by others, so {want} is impossible from the shop.")
    if unit["unlock"] and cost >= 4 and want > 3 and (players_unlocked is None or players_unlocked < 4):
        upper_bound = True
        notes.append("This is a ceiling. Riot cuts the odds of an unlockable 4- or 5-cost once you hold 3 copies, "
                     "until 4 players have it unlocked, and hasn't said by how much.")
    if cost == 7:
        notes.append("7-costs are assumed to share the 5-cost slot odds. Riot only says they count as Legendary.")

    return {
        "champion": name, "cost": cost, "patch": patch, "level": level,
        "copies_wanted": want, "copies_owned": owned, "copies_left_in_pool": start_left - owned,
        "chance": sum(p for have, p in done.items() if have >= want),
        "is_upper_bound": upper_bound,
        "chance_to_see_one_per_shop": 1 - hits(owned)[0],
        "final_copies": {str(k): done[k] for k in sorted(done)},
        "average_copies": sum(k * p for k, p in done.items()),
        "average_rolls": rolls, "average_gold_spent": spent,
        "gold_needed_for": gold_for,
        "chance_by_gold": curve,
        "same_cost_champions_in_shop": rivals, "other_copies_in_pool": count - tier_taken,
        "notes": notes,
    }


def main():
    ap = argparse.ArgumentParser(description="Chance of hitting a champion by rolling")
    ap.add_argument("champion")
    ap.add_argument("--level", type=int, required=True)
    ap.add_argument("--gold", type=int, required=True)
    ap.add_argument("--stars", type=int, default=2)
    ap.add_argument("--copies", type=int, help="total copies wanted, instead of --stars")
    for flag, text in (("--owned", "copies you have"), ("--taken", "copies of it other players have"),
                       ("--tier-taken", "other copies of the same cost out of the pool"),
                       ("--keep-gold", "gold you won't go below"), ("--free-rolls", "free rerolls")):
        ap.add_argument(flag, type=int, default=0, help=text)
    ap.add_argument("--held", nargs="*", default=[], metavar="NAME=N", help="other champions out of the pool")
    ap.add_argument("--unlocked", nargs="*", default=[], metavar="NAME")
    ap.add_argument("--faded", nargs="*", default=[], metavar="NAME", help="unlocked, but you've been ignoring it")
    ap.add_argument("--players-unlocked", type=int)
    ap.add_argument("--just-unlocked", action="store_true")
    ap.add_argument("--json", action="store_true", help="print everything")
    a = vars(ap.parse_args())
    as_json = a.pop("json")
    try:
        a["held"] = {n: int(c) for n, c in (h.rsplit("=", 1) for h in a["held"])}
        r = roll_odds(**a)
    except ValueError as e:
        ap.error(str(e))
    if as_json:
        print(json.dumps(r, indent=1))
        return
    most = "at most " if r["is_upper_bound"] else ""
    print(f"{r['champion']}, {r['copies_owned']} to {r['copies_wanted']} copies at level {r['level']}: "
          f"{most}{r['chance']:.1%}")
    print(f"Per shop: {r['chance_to_see_one_per_shop']:.1%} to see at least one. "
          f"{r['copies_left_in_pool']} copies left in the pool.")
    print(f"On average: {r['average_rolls']:.1f} rolls, {r['average_gold_spent']:.0f} gold, "
          f"ending on {r['average_copies']:.1f} copies.")
    print("Gold needed: " + ", ".join(f"{g if g is not None else f'over {CURVE_MAX}'} for {t}%"
                                      for t, g in r["gold_needed_for"].items()))
    for n in r["notes"]:
        print("Note: " + n)


if __name__ == "__main__":
    main()
