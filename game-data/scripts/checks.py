"""Checks run on every build: file shape, known patch changes, and agreement with the reference."""
import re

from reference import norm, numbers


def check_shape(raw):
    """Catch MetaTFT moving things around before it can produce quietly wrong data."""
    problems = []
    for kind, fields, least in (
        ("units", ("apiName", "stats", "traitApiNames", "role"), 90), ("traits", ("apiName", "name", "effects", "units"), 30),
        ("items", ("apiName", "name", "composition"), 100), ("augments", ("apiName", "name", "rarity"), 200),
        ("encounters", ("apiName", "name", "desc"), 10),
    ):
        rows = raw.get(kind)
        if not isinstance(rows, list) or len(rows) < least:
            problems.append(f"{kind}: expected at least {least} entries, found {len(rows) if isinstance(rows, list) else 'none'}")
            continue
        for f in fields:
            missing = sum(f not in r for r in rows)
            if missing:
                problems.append(f"{kind}: {missing} entries have no '{f}'")
    for f in ("release", "generated"):
        if f not in raw.get("_metadata", {}):
            problems.append(f"_metadata has no '{f}'")
    return problems


def value_rows(entry):
    """Each row of numbers an entry holds, by star, tier or stage."""
    rows = [[v for _, v in points] for points in entry["values"].values()]
    if "stats" in entry and isinstance(entry["stats"], dict):
        s = entry["stats"]
        rows += [[v] for v in (s["armor"], s["mr"], s["max_mana"], s["ad"][0]) if v is not None]
    return rows


def has(rows, wanted):
    """True when the numbers appear in order at the start of a row, or anywhere in it if there is only one."""
    def same(a, b):
        return abs(a - b) < 1e-6
    for row in rows:
        if len(wanted) == 1 and any(same(v, wanted[0]) for v in row):
            return True
        if len(wanted) > 1 and any(all(same(a, b) for a, b in zip(row[i:], wanted)) and len(row) - i >= len(wanted)
                                   for i in range(len(row))):
            return True
    return False


def check_changes(data, files, applied=()):
    out = []
    for f in files:
        for c in f["changes"]:
            entries = [e for e in data["champions" if c["kind"] == "units" else c["kind"]]
                       if norm(e["name"].split(" (")[0]) == norm(c["name"])]
            rows = [r for e in entries for r in value_rows(e)]
            # A share may be stored as 0.35, 35 or 1.35.
            forms = [c["new"]]
            if c["new"] and max(c["new"]) < 3 and any(v != int(v) for v in c["new"]):
                forms += [[v * 100 for v in c["new"]], [v + 1 for v in c["new"]]]
            if c.get("overridden_by") in applied:
                result = "overridden in game"
            elif any(has(rows, form) for form in forms):
                result = "confirmed"
            else:
                result = "stale" if c["old"] and has(rows, c["old"]) else "not found"
            out.append({"change": f"{c['name']}: {c['what']}", "old": c["old"], "new": c["new"], "result": result,
                        "patch": f["patch"]})
    return out


def equal(a, b):
    """Same value, allowing for the reference rounding Health and AD."""
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(equal(x, y) for x, y in zip(a, b))
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return a == b or (a > 50 and abs(a - b) < 0.5)
    return a == b


def stat_names(line):
    """'250 Health 2 Mana Regen' and '+250 Health, +2 Mana Regen' as the same thing. Steadfast Heart's Health has no label."""
    return {(m[1], norm(m[2] or "Health").replace("durability", "dura")) for m in re.finditer(r"([\d.]+%?)\s*([A-Za-z][A-Za-z ]*[A-Za-z])?", line)}


def compare(data, ref):
    """Differences between the built data and the reference, as {where, built, reference}."""
    out = []

    def add(where, built, reference):
        out.append({"where": where, "built": built, "reference": reference})

    def text_numbers(where, built, reference):
        b, r = numbers(built), numbers(reference)
        if b != r:
            add(where, f"only here: {sorted(b - r)}", f"only here: {sorted(r - b)}")

    names = {c["name"] for c in data["champions"]}
    for missing in sorted(names ^ set(ref["champions"])):
        add(f"champion {missing}", missing in names, missing in ref["champions"])
    for c in data["champions"]:
        r = ref["champions"].get(c["name"])
        if not r:
            continue
        s = c["stats"]
        for key, built in {
            "cost": c["cost"], "role": c["role"], "hp": s["hp"], "ad": s["ad"] if any(s["ad"]) else None,
            "attack_speed": s["attack_speed"], "armor": s["armor"], "mr": s["mr"], "range": s["range"],
            "mana": [s["starting_mana"], s["max_mana"]] if s["max_mana"] else None,
        }.items():
            theirs = r[key]
            if isinstance(theirs, list) and len(theirs) == 1 and not isinstance(built, list):
                theirs = theirs[0]
            if not equal(built, theirs):
                add(f"{c['name']} {key}", built, theirs)
        if sorted(c["traits"]) != sorted(r["traits"]):
            add(f"{c['name']} traits", c["traits"], r["traits"])
        text_numbers(f"{c['name']} ability", c["ability"]["text"], r["ability"])
    for t in data["traits"]:
        r = ref["traits"].get(t["name"])
        if not r:
            add(f"trait {t['name']}", True, False)
            continue
        for tier in t["tiers"]:
            theirs = " ".join(r["tiers"].get(str(tier["units"]), []))
            if t["type"] != "unique" and not numbers(tier["text"]) <= numbers(theirs):
                add(f"{t['name']} ({tier['units']})", tier["text"], theirs)
        if not numbers(t["text"]) <= numbers(t["details"] or ""):
            add(f"{t['name']} text", t["text"], sorted(numbers(t["text"]) - numbers(t["details"] or "")))
    items = {norm(k): v for k, v in ref["items"].items()}
    for i in data["items"]:
        r = items.get(norm(i["name"]))
        if r:
            text_numbers(f"item {i['name']}", i["stats"] + " " + i["text"], r["stats"] + " " + r["text"])
            if stat_names(i["stats"]) != stat_names(r["stats"]):
                add(f"item {i['name']} stats", i["stats"], r["stats"])
    augments = {(tier, norm(n)): v for (tier, n), v in ref["augments"].items()}
    rounds = {}
    for a in data["augments"]:
        key = (a["tier"], norm(a["name"]))
        rounds.setdefault(key, set()).update(a["rounds"])
        r = augments.get(key)
        if not r:
            add(f"augment {a['name']}", True, False)
        elif not numbers(a["text"]) <= numbers(r["text"]):
            add(f"augment {a['name']} ({a['tier']})", a["text"], r["text"])
    for key, r in augments.items():
        if key not in rounds:
            add(f"augment {key[1]}", False, True)
        elif rounds[key] != set(r["rounds"]) and not r["disabled"]:
            add(f"augment {key[1]} rounds", sorted(rounds[key]), sorted(set(r["rounds"])))
    for e in data["encounters"]:
        if not e["chance"]:
            add(f"encounter {e['name']}", True, False)
    return out
