"""Run: python3 test_page.py   Checks core.js against roll_odds.py on 300 random cases. Needs Node."""
import json
import random
import subprocess
from pathlib import Path

from build_page import page_data
from roll_odds import load, roll_odds, tier

rng = random.Random(7)
champions = load()[1]
cases, expected = [], []
while len(cases) < 300:
    c = rng.choice(champions)
    want = rng.choice([1, 3, 3, 9])
    owned = rng.randint(0, want - 1)
    taken = rng.randint(0, min(6, c["copies_in_pool"] - owned))
    unlocks = {o["id"]: rng.choice(["open", "faded"]) for o in champions
               if o["unlock"] and o is not c and tier(o["cost"]) == tier(c["cost"]) and rng.random() < 0.4}
    faded = bool(c["unlock"]) and rng.random() < 0.3
    s = dict(id=c["id"], level=rng.randint(1, 11), gold=rng.randint(0, 120), want=want, owned=owned, taken=taken,
             tierTaken=rng.randint(0, 40), keepGold=rng.choice([0, 0, 10, 50]), freeRolls=rng.randint(0, 5),
             justUnlocked=bool(c["unlock"]) and rng.random() < 0.3, faded=faded, unlocks=unlocks)
    r = roll_odds(c["id"], s["level"], s["gold"], copies=want, owned=owned, taken=taken, tier_taken=s["tierTaken"],
                  unlocked=[i for i, v in unlocks.items() if v == "open"],
                  faded=[i for i, v in unlocks.items() if v == "faded"] + ([c["id"]] if faded else []),
                  just_unlocked=s["justUnlocked"], keep_gold=s["keepGold"], free_rolls=s["freeRolls"])
    cases.append(s)
    expected.append([r["chance"], r["chance_to_see_one_per_shop"], *r["chance_by_gold"]])

js = ("const {rollOdds}=require(process.argv[1]);const {data,cases}=JSON.parse(require('fs').readFileSync(0));"
      "console.log(JSON.stringify(cases.map(s=>{const r=rollOdds(data,s);return [r.chance,r.perShop,...r.curve]})))")
got = json.loads(subprocess.run(["node", "-e", js, str(Path(__file__).with_name("core.js").resolve())],
                                input=json.dumps({"data": page_data(), "cases": cases}),
                                capture_output=True, text=True, check=True).stdout)
worst = max(abs(a - b) for e, g in zip(expected, got) for a, b in zip(e, g, strict=True))
print(f"{len(cases)} cases, largest difference {worst:.1e}")
raise SystemExit(worst > 1e-9)
