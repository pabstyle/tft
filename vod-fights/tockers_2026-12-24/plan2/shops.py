"""How likely agrim holds five different melee units by 1-4 of a Tocker's run.   python3 shops.py
Counts only what is certain: the shop each round opens with at levels 1 to 4, and buying one unit of a kind. Rerolls and
units given for free only help, so the real chance is higher. The second number adds free rerolls at level 4 (agrim had 6 left)."""
import random, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / 'calculators/roll_odds'))
from roll_odds import load
OK = {'Elise', 'Kayn', 'Kennen', 'Lillia', 'Olaf', 'Sett', 'Taric', 'Katarina', 'Annie', 'Camille', 'Gragas', 'Illaoi', 'Jax', 'Nasus', 'Qiyana', 'Renekton'}
rules, champions, _ = load(); odds = {int(k): v for k, v in rules['shop_odds_percent_by_level'].items()}
units = {c: [u['name'] for u in champions if u['cost'] == c and not u.get('unlock')] for c in (1, 2, 3)}
def run(levels):
    got = set()
    for l in levels:
        for _ in range(5):
            c = random.choices([1, 2, 3, 4, 5], odds[l])[0]
            if c < 4: got |= {random.choice(units[c])} & OK
    return len(got)
random.seed(1); N = 100000
for name, levels in [('opening shops only', [1, 2, 3, 4]), ('with 3 free rerolls', [1, 2, 3, 4, 4, 4, 4]), ('with 6 free rerolls', [1, 2, 3, 4] + [4] * 6)]:
    r = [run(levels) for _ in range(N)]; print(name + ':', ', '.join(f'{k} or more {sum(x >= k for x in r) / N:.1%}' for k in (4, 5, 6)))
