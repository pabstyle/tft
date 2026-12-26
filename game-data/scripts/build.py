#!/usr/bin/env python3
"""Build the TFT game data set: MetaTFT's file + corrections + agrim's reference.

  python3 scripts/build.py              download the latest MetaTFT file, then build
  python3 scripts/build.py --offline    rebuild from the newest saved copy

Needs only Python 3.9+. Exits with status 1 if something needs a person to look at it.
"""
import argparse
import datetime
import hashlib
import json
import pathlib
import re
import sys
import urllib.request

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import reference as ref_md
from checks import check_changes, check_shape, compare
from render import STARS, UNRESOLVED, curve_at, lookup, render

ROOT = pathlib.Path(__file__).resolve().parent.parent
METATFT = "https://data.metatft.com/lookups/TFTSet19_latest_en_us.json"
DDRAGON = "https://ddragon.leagueoflegends.com"
DDRAGON_FILES = {"units": "tft-champion", "traits": "tft-trait", "items": "tft-item", "augments": "tft-augments"}
AGENT = {"User-Agent": "Mozilla/5.0 (tft-game-data)"}


def load(path):
    return json.loads(pathlib.Path(path).read_text("utf-8"))


def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", "utf-8")


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=60) as r:
        return r.read()


def download():
    """Save new copies of both sources. A copy is kept only when its content changed."""
    raw = get(METATFT)
    meta = json.loads(raw)["_metadata"]
    build = meta["release"].split("-")[1].split(".Set")[0]
    name = f"{build}_{meta['generated'][:10]}_{hashlib.sha256(raw).hexdigest()[:8]}.json"
    path = ROOT / "snapshots/metatft" / name
    if not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(raw)
    version = json.loads(get(f"{DDRAGON}/api/versions.json"))[0]
    ids = {}
    for kind, file in DDRAGON_FILES.items():
        data = json.loads(get(f"{DDRAGON}/cdn/{version}/data/en_US/{file}.json"))["data"]
        ids[kind] = {i: e["name"] for i, e in data.items()}
    save(ROOT / "snapshots/data_dragon" / f"{version}.json", ids)


def newest(folder):
    """The newest copy, by the version number at the start of its file name, then by the rest."""
    def key(p):
        version = p.stem.split("_")[0]
        return [int(x) for x in version.split(".")], p.stem
    files = sorted((ROOT / folder).glob("*.json"), key=key)
    if not files:
        sys.exit(f"No saved copy in {folder}. Run without --offline first.")
    return files[-1]


def patch_number(text):
    """(19, 2) from '19.2b' or '19.2.0.6144448'."""
    return tuple(int(x) for x in re.findall(r"\d+", text)[:2])


def close(a, b):
    return len(a) == len(b) and all(abs(x - y) < 1e-6 for x, y in zip(a, b))


def apply_corrections(raw, files):
    """Edit the raw data in place. Returns what happened to each correction."""
    log = []
    file_patch = patch_number(raw["_metadata"]["release"])
    for file in files:
        doc = load(file)
        # In a file from a later patch, a third value means the number simply changed again.
        mismatch = "superseded" if file_patch > patch_number(doc["patch"]) else "conflict"
        for c in doc["corrections"]:
            entity = next((e for e in raw[c["kind"]] if e["apiName"] == c["id_in_file"]), None)
            entry = {"id": c["id"], "patch": doc["patch"], "source": c["source"], "trust": c["trust"], "note": c.get("note")}
            if entity is None:
                entry["result"] = mismatch
                entry["detail"] = f"{c['id_in_file']} is not in the file"
            elif "only_while" in c and not still_true(entity, c["only_while"]):
                entry["result"] = "superseded"
                entry["detail"] = f"{c['only_while']['row']} is no longer {c['only_while']['value']}"
            elif "stat" in c:
                current = entity["stats"].get(c["stat"])
                if current == c["old"]:
                    entity["stats"][c["stat"]] = c["new"]
                    entry["result"] = "applied"
                else:
                    entry["result"] = "already in file" if current == c["new"] else mismatch
                entry["detail"] = f"{c['stat']}: file had {current}, correction is {c['old']} to {c['new']}"
            else:
                points = lookup(entity, c["row"])
                old, new = c["stars_1_to_3"]["old"], c["stars_1_to_3"]["new"]
                current = [curve_at(points, s, False) for s in STARS] if points else []
                if close(current, old):
                    set_row(entity, c["row"], new)
                    entry["result"] = "applied"
                else:
                    entry["result"] = "already in file" if close(current, new) else mismatch
                entry["detail"] = f"{c['row']}: file had {current}, correction is {old} to {new}"
            if entry["result"] in ("applied", "already in file"):
                entity.setdefault("_corrections", []).append(entry)
            log.append({**entry, "entity": c["id_in_file"]})
    return log


def still_true(entity, condition):
    points = lookup(entity, condition["row"])
    return bool(points) and close([curve_at(points, condition["tier"], False)], [condition["value"]])


def set_row(entity, row, new):
    """Write stars 1 to 3 everywhere the file repeats a row."""
    for table in ("curveTable", "curveValues"):
        points = (entity.get(table) or {}).get(row)
        if points:
            # A value that is the same at every star changes at 4 stars too. Otherwise Riot's notes don't say.
            fourth = new[0] if len({v for _, v in points}) == 1 else curve_at(points, 4, False)
            entity[table][row] = [[s, v] for s, v in zip(STARS, new)] + [[4, fourth]]
    for holder in (entity, entity.get("ability") or {}):
        for calc in (holder.get("attributeCalcs") or {}).values():
            for term in calc["terms"]:
                if term.get("row") == row:
                    key = "values" if term["type"] == "flat" else "coefficient"
                    term[key] = list(new) + term[key][3:]


def rows_by_name(entity):
    """Raw values, for calculators. Each row is a list of [star, tier or stage, value] points."""
    return entity.get("curveTable") or entity.get("curveValues") or {}


def stamp(entity, base, live, extra=()):
    """Where an entry came from and whether Riot's own Data Dragon lists it for the live patch."""
    out = {"base": base, "in_data_dragon": live}
    if entity.get("_corrections"):
        out["corrections"] = [{k: c[k] for k in ("id", "result", "source", "trust", "note") if c.get(k)}
                              for c in entity["_corrections"]]
    if extra:
        out["from_reference"] = list(extra)
    return out


def fill_text(text, ref_text):
    """Use the reference's wording when the file leaves a number to the game, unless the numbers
    the file does give disagree, which means the reference is out of date."""
    if UNRESOLVED in text and ref_text and ref_md.numbers(text) <= ref_md.numbers(ref_text):
        return ref_text, ["text"]
    return text, []


def build_units(raw, ref, base, live):
    champions, others = [], []
    trait_names = {t["apiName"]: t["name"] for t in raw["traits"]}
    for u in raw["units"]:
        if not u.get("name") or not u.get("stats"):
            continue
        ability = u.get("ability") or {}
        text = render(u, ability.get("desc"), "unit", ability.get("attributeCalcs") or u.get("attributeCalcs"))
        s = u["stats"]
        entry = {"id": u["apiName"], "name": u["name"]}
        if u["apiName"] not in live["units"]:
            others.append({**entry, "stats": s, "ability": {"name": ability.get("name"), "text": text},
                           "values": rows_by_name(u), "sources": stamp(u, base, False)})
            continue
        if u["name"] == "Akali":
            entry["name"] = "Akali (K/DA)" if "KDA" in u["apiName"] else "Akali (True Damage)"
        r = ref["champions"].get(entry["name"], {})
        text, from_ref = fill_text(text, r.get("ability"))
        cost = u["cost"]
        hp = s.get("hp")
        used = from_ref + [k for k in ("unlock", "notes") if r.get(k)]
        champions.append({
            **entry,
            "cost": cost,
            "copies_in_pool": u.get("poolCount"),
            "traits": [trait_names.get(t, t) for t in u["traitApiNames"]],
            "role": raw["roles"].get(u["role"], u["role"]),
            "stats": {
                "hp": [round(hp * 1.8 ** i, 2) for i in range(3)] if hp else None,
                "ad": (s["damageByStar"] + [0, 0, 0])[:3],
                "attack_speed": s["attackSpeed"], "armor": s["armor"], "mr": s["magicResist"], "range": s["range"],
                "starting_mana": s.get("initialMana"), "max_mana": s.get("mana"),
                "crit_chance": s["critChance"], "crit_damage": s["critMultiplier"],
            },
            "unlock": r.get("unlock"),
            "ability": {"name": ability.get("name"), "text": text, "notes": r.get("notes") or []},
            "values": rows_by_name(u),
            "sources": stamp(u, base, True, used),
        })
    return sorted(champions, key=lambda c: (c["cost"], c["name"])), sorted(others, key=lambda c: c["name"])


def build_traits(raw, ref, base, live):
    unit_names = {u["apiName"]: u["name"] for u in raw["units"]}
    out = []
    for t in raw["traits"]:
        r = ref["traits"].get(t["name"], {})
        # A unique trait belongs to one champion, so its values go by star level, not by tier.
        scope = "unit" if t.get("type") == "unique" else "trait"
        text, from_ref = fill_text(render(t, t.get("desc"), scope), r.get("text"))
        out.append({
            "id": t["apiName"], "name": t["name"], "type": t.get("type") or "band", "text": text,
            "tiers": [{"units": e["minUnits"], "text": render(t, e.get("desc"), scope)} for e in t["effects"]],
            "champions": [unit_names.get(u["unit"], u["unit"]) for u in t["units"]],
            "details": r.get("text") if r else None,
            "reward_tables": r.get("tables") or [],
            "values": rows_by_name(t),
            "sources": stamp(t, base, t["apiName"] in live["traits"],
                             from_ref + ["details"] * bool(r) + ["reward_tables"] * bool(r.get("tables"))),
        })
    return sorted(out, key=lambda t: t["name"])


def build_items(raw, ref, base, live):
    names = {i["apiName"]: i["name"] for i in raw["items"]}
    by_name = {ref_md.norm(k): v for k, v in ref["items"].items()}
    out = []
    for i in raw["items"] + raw["armory_items"]:
        r = by_name.get(ref_md.norm(i["name"]), {})
        text, from_ref = fill_text(render(i, i.get("desc"), "flat"), r.get("text"))
        out.append({
            "id": i["apiName"], "name": i["name"], "group": r.get("group"),
            "recipe": [names.get(c, c) for c in i["composition"]],
            # The Manager Emblem marks its Mana Regen with the icon for plain Mana.
            "stats": render(i, re.sub(r'(row="\w*ManaRegen" icon="icon\.)Mana"', r'\1ManaRegen"', i.get("statLine") or ""), "flat"), "text": text, "details": r.get("text"), "unique": i["unique"],
            "values": rows_by_name(i),
            "sources": stamp(i, base, i["apiName"] in live["items"], from_ref + ["group", "details"] * bool(r)),
        })
    return sorted(out, key=lambda i: i["name"])


def build_augments(raw, ref, base, live):
    by_name = {(tier, ref_md.norm(n)): v for (tier, n), v in ref["augments"].items()}
    rewards = {ref_md.norm(k): v for k, v in ref["augment_rewards"].items()}
    out = []
    for a in raw["augments"]:
        r = by_name.get((a["rarity"], ref_md.norm(a["name"])), {})
        text, from_ref = fill_text(render(a, a.get("desc"), "flat"), r.get("text"))
        reward = rewards.get(ref_md.norm(a["name"]))
        out.append({
            "id": a["apiName"], "name": a["name"], "tier": a["rarity"], "rounds": a.get("rounds") or [], "text": text,
            "kind": a["type"], "disabled": r.get("disabled", False), "rewards": reward,
            "values": rows_by_name(a),
            "sources": stamp(a, base, a["apiName"] in live["augments"],
                             from_ref + ["disabled"] * r.get("disabled", False) + ["rewards"] * bool(reward)),
        })
    return sorted(out, key=lambda a: a["name"])


def build_encounters(raw, ref, base):
    by_name = {ref_md.norm(k): v for k, v in ref["encounters"].items()}
    out = []
    for e in raw["encounters"]:
        r = by_name.get(ref_md.norm(e["name"]), {})
        out.append({"id": e["apiName"], "name": e["name"], "chance": r.get("chance"), "text": render(e, e["desc"], "flat"),
                    "details": r.get("effect"), "loot": ref["encounter_tables"].get(e["name"] + " loot") or
                    ref["encounter_tables"].get(e["name"] + " amounts"),
                    "sources": {"base": base, "from_reference": ["chance", "details", "loot"]}})
    return sorted(out, key=lambda e: e["name"])


def build_rules(ref, reference_name):
    """Economy and round rules. MetaTFT's file has none of these, so they come from the reference,
    plus combat_rules.json for rules worked out in game."""
    b = ref["basics"]

    def number(text):
        text = text.strip("%").replace(",", "")
        return float(text) if "." in text else int(text) if text.isdigit() else None

    levels = b["Levels and shop odds"]["tables"][0]["rows"]
    pool = b["Champion pool"]["tables"][0]["rows"]
    damage = b["Player damage"]["tables"][0]["rows"][0]
    return {
        "source": f"{reference_name}, which lists where each number came from. None of this is in MetaTFT's file. Each combat rule has its own source.",
        "calculator_values": {
            "source": "The reference's tables and sentences, typed as numbers",
            "shop_odds_percent_by_level": {r["Level"]: [number(r[f"{c}-cost"]) or 0 for c in range(1, 6)] for r in levels},
            "xp_to_next_level": {r["Level"]: number(r["XP to next level"]) for r in levels},
            "copies_in_pool_by_cost": {r["Cost"]: number(r["Copies of each"]) for r in pool},
            "champions_by_cost": {r["Cost"]: number(r["Champions"]) for r in pool},
            "free_xp_per_round": 2, "xp_purchase": {"gold": 4, "xp": 4}, "reroll_gold": 2,
            "base_income_by_round": {"1-2": 2, "1-3": 2, "1-4": 3, "2-1": 4, "later": 5},
            "interest": {"gold_per_1_interest": 10, "maximum": 5}, "player_combat_win_gold": 1,
            "streak_gold": {"2": 1, "3": 1, "4": 1, "5": 2, "6+": 3},
            "sell_value": "full price at 1 star and for any 1-cost; 1 gold less than paid at 2 stars and above",
            "stage_damage": {k: number(v) for k, v in damage.items() if k != "Stage"},
            "damage_per_surviving_champion": 1, "player_health": 100, "bench_slots": 9,
        },
        "combat_rules": load(ROOT / "combat_rules.json"),
        "sections": b,
        "not_published": ref["not_published"],
    }


def attach(data, file, field, text):
    """Add the notes in a file to the entries they name."""
    for d in load(ROOT / file):
        entries = [e for e in data[d["kind"]] if e["name"] in d["names"]]
        if len(entries) < len(d["names"]):
            sys.exit(f"{file} names something that isn't in {d['kind']}: {d['names']}")
        for e in entries:
            e.setdefault(field, []).append(text(d))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--offline", action="store_true", help="use the newest saved copies")
    args = ap.parse_args()
    if not args.offline:
        download()

    snapshot, dd = newest("snapshots/metatft"), newest("snapshots/data_dragon")
    raw, live = load(snapshot), load(dd)
    problems = check_shape(raw)
    if problems:
        sys.exit("MetaTFT's file changed shape, so nothing was built:\n- " + "\n- ".join(problems))
    reference_file = max((ROOT / "reference").glob("*.md"))
    ref = ref_md.parse(reference_file.read_text("utf-8"))
    meta = raw["_metadata"]
    base = f"MetaTFT {meta['release'].split('.Set')[0].removeprefix('rls-')} ({meta['generated'][:10]})"

    log = apply_corrections(raw, sorted((ROOT / "corrections").glob("*.json")))
    champions, other_units = build_units(raw, ref, base, live)
    data = {
        "champions": champions, "other_units": other_units, "traits": build_traits(raw, ref, base, live),
        "items": build_items(raw, ref, base, live), "augments": build_augments(raw, ref, base, live),
        "encounters": build_encounters(raw, ref, base), "rules": build_rules(ref, reference_file.name),
    }
    attach(data, "disputes.json", "disputes", lambda d: d["question"])
    attach(data, "unconfirmed.json", "unconfirmed", lambda d: d["note"])
    attach(data, "in_game_checks.json", "confirmed_in_game", lambda d: f"{d['date']}: {d['result']}")
    file_patch = patch_number(meta["release"])
    change_files = [f for f in (ROOT / "patch_changes").glob("*.json") if patch_number(f.stem) == file_patch]
    changes = check_changes(data, [load(f) for f in change_files],
                            {c["id"] for c in log if c["result"] == "applied"})
    differences = compare(data, ref)
    accepted = load(ROOT / "accepted_differences.json") if (ROOT / "accepted_differences.json").exists() else {}
    open_differences = [d for d in differences if d["where"] not in accepted]
    stale_accepted = sorted(set(accepted) - {d["where"] for d in differences})

    for kind, entries in data.items():
        save(ROOT / "data" / f"{kind}.json", entries)
    hotfixes = sorted(f.stem for f in (ROOT / "corrections").glob("*.json") if patch_number(f.stem) == file_patch)
    patch = hotfixes[-1] if hotfixes else ".".join(map(str, file_patch))
    manifest = {
        "patch": patch, "built": datetime.date.today().isoformat(),
        "sources": {"base": f"snapshots/metatft/{snapshot.name}", "corrections": [c["id"] for c in log],
                    "reference": f"reference/{reference_file.name}", "live_ids": f"snapshots/data_dragon/{dd.name}"},
        "counts": {k: len(v) for k, v in data.items() if isinstance(v, list)},
        "corrections": log, "patch_note_checks": changes, "open_differences": open_differences,
        "accepted_differences": [{**d, "reason": accepted[d["where"]]} for d in differences if d["where"] in accepted],
        "not_in_data_dragon": [f"{k}: {e['name']}" for k in ("champions", "items", "augments") for e in data[k]
                               if not e["sources"].get("in_data_dragon")],
    }
    save(ROOT / "data/report.json", manifest)

    def count(rows, key, value):
        return sum(r[key] == value for r in rows)
    conflicts, stale = count(log, "result", "conflict"), count(changes, "result", "stale")
    unclear = count(changes, "result", "not found")
    print(f"Built {patch} from {snapshot.name}")
    print("  " + ", ".join(f"{n} {k}" for k, n in manifest["counts"].items()))
    print(f"  corrections: {count(log, 'result', 'applied')} applied, {count(log, 'result', 'already in file')} already in file, {conflicts} in conflict")
    print(f"  patch-note changes: {count(changes, 'result', 'confirmed')} confirmed, {count(changes, 'result', 'overridden in game')} overridden in game, {stale} stale, {unclear} not found")
    print(f"  against the reference: {len(open_differences)} open differences, {len(manifest['accepted_differences'])} already looked at")
    if not change_files:
        print(f"  no patch_changes file for {patch}, so this patch's known changes were NOT checked")
    for w in stale_accepted:
        print(f"  accepted difference no longer occurs: {w}")
    sys.exit(1 if conflicts or stale or unclear or open_differences or not change_files else 0)


if __name__ == "__main__":
    main()
