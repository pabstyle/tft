"""Turn MetaTFT's tooltip markup and curve tables into plain text with real numbers."""
import re

STARS = (1, 2, 3)
SCALING_NAMES = {
    "AbilityPower": "AP", "AttackDamage": "AD", "HealthMax": "max Health", "Health": "Health",
    "Armor": "Armor", "MagicResist": "MR", "AttackSpeed": "Attack Speed", "Level": "level",
    "ManaPerAttack": "Mana per attack",
}
RATIOS = {"max Health", "Health", "Armor", "MR", "Attack Speed"}
UNRESOLVED = "[set in game]"


def curve_at(points, x, linear):
    """Value of a curve at x. Star-level curves hold their value until the next key;
    trait-tier curves are read as straight lines between keys."""
    if x <= points[0][0]:
        return points[0][1]
    for (x0, y0), (x1, y1) in zip(points, points[1:]):
        if x < x1:
            return y0 + (y1 - y0) * (x - x0) / (x1 - x0) if linear else y0
    return points[-1][1]


ICONS = {
    "ap": "AP", "ad": "AD", "as": "Attack Speed", "mr": "MR", "manaregen": "Mana Regen", "damageamp": "Damage Amp",
    "critchance": "Crit Chance", "armormr": "Armor and MR", "adap": "AD and AP", "coin": "", "star": "star",
}


def icon_name(icon):
    icon = icon.strip().split(".")[-1]
    return ICONS.get(icon.lower(), icon)


def num(v):
    v = round(v, 4)
    return str(int(v)) if v == int(v) else f"{v:g}" if abs(v) < 1e5 else str(v)


def fmt(v, style):
    style = (style or "").lower()
    if style in ("percent", "p"):
        return num(v * 100) + "%"
    if style in ("percentminusone", "minus1"):
        return num((v - 1) * 100) + "%"
    if style == "invertedpercent":
        return num((1 - v) * 100) + "%"
    return num(v)


def joined(values, style=None):
    out = [fmt(v, style) for v in values]
    return out[0] if len(set(out)) == 1 else "/".join(out)


def attrs(tag):
    return {k: v.strip() for k, v in re.findall(r'(\w+)="([^"]*)"', tag)}


def lookup(entity, row):
    for table in (entity.get("curveTable") or {}, entity.get("curveValues") or {}):
        for key, points in table.items():
            if key.strip().lower() == row.strip().lower() and points:
                return points
    return None


def calc_form(calcs, name, seen=()):
    """A calculation as {scaling: [value at 1, 2, 3 stars]}, or None when the game sets it at run time.
    Example: {'AD': [105, 160, 240], 'AP': [15, 25, 45]}. Shares of Health, Armor, MR and Attack Speed are fractions."""
    calc = calcs.get(name)
    if calc is None or name in seen:
        return None
    form = {}
    for t in calc["terms"]:
        if t["type"] == "runtime" or t["op"] not in ("add", "override", "multiply", "divide"):
            return None
        values = t.get("values") if t["type"] == "flat" else t.get("coefficient")
        if values is None or any(t.get(k) for k in ("postAdd", "preAdd")):
            return None
        values = values if isinstance(values, list) else [values]
        values = (values + [values[-1]] * 3)[:3]
        scaling = t.get("scaling") or "" if t["type"] == "scaled" else None
        if scaling is None:
            term = {"flat": values}
        elif "Calc" in scaling:
            inner = calc_form(calcs, "TFTCalculationAttributes." + scaling, seen + (name,))
            if inner is None:
                return None
            term = {k: [x * y for x, y in zip(v, values)] for k, v in inner.items()}
        elif scaling in SCALING_NAMES:
            term = {SCALING_NAMES[scaling]: values}
        else:
            return None
        if t["op"] in ("multiply", "divide") and form:
            if set(term) != {"flat"}:
                return None
            by = [x if t["op"] == "multiply" else 1 / x if x else 0 for x in term["flat"]]
            form = {k: [x * y for x, y in zip(v, by)] for k, v in form.items()}
            continue
        if t["op"] == "override":
            form = {}
        for k, v in term.items():
            form[k] = [x + y for x, y in zip(form[k], v)] if k in form else list(v)
    return {k: [round(x, 4) for x in v] for k, v in form.items() if any(v)} or {"flat": [0, 0, 0]}


def calc_text(calcs, name, style=None):
    """Write a calculation out, e.g. '120/185/285 (105/160/240 AD + 15/25/45 AP)'."""
    form = calc_form(calcs, name)
    if form is None:
        return None
    if (style or "").lower() == "percentminusone":
        # Stored as a multiplier such as 1.09, shown as 9%.
        flat = [x - 1 for x in form.pop("flat", [0, 0, 0])]
        form, style = ({**form, "flat": flat} if any(flat) else form), "percent"
    parts = []
    for scaling, values in form.items():
        text = joined(values, "percent" if scaling in RATIOS else style)
        parts.append(text if scaling == "flat" else f"{text} {scaling}")
    total = None
    if set(form) <= {"AP", "AD", "flat"}:
        total = joined([sum(v) for v in zip(*form.values())], style)
    if len(parts) == 1:
        scaling = next(iter(form))
        return parts[0] if scaling == "flat" or total is None else f"{total} ({scaling})"
    return f"{total} ({' + '.join(parts)})" if total else f"({' + '.join(parts)})"


def curve_text(entity, a, scope):
    points = lookup(entity, a.get("row", "")) or lookup(entity, a.get("fallbackRow", ""))
    if not points:
        return None
    style = a.get("format")
    if a.get("column"):
        return fmt(curve_at(points, float(a["column"]), scope == "trait"), style)
    if scope == "unit":
        return joined([curve_at(points, s, False) for s in STARS], style)
    return fmt(points[0][1] if scope != "trait" else curve_at(points, 1, True), style)


def drop_live_counters(text):
    """Remove in-match counters such as '(Current: 3/8)', and the tournament credits on some augments."""
    text = re.sub(r"\s*\([^()]*" + re.escape(UNRESOLVED) + r"[^()]*\)", "", text)
    text = re.sub(r"\{[\w.]+\}", "", text)
    lines = [l for l in text.split("\n")
             if not re.match(r"^.{5,60}, 20\d\d$", l.strip()) and not re.match(r"^\s*[\w' ]+:\s*" + re.escape(UNRESOLVED), l)]
    return "\n".join(lines)


def render(entity, text, scope, calcs=None):
    """scope: 'unit' (indexed by star), 'trait' (indexed by tier) or 'flat'."""
    if not text:
        return ""
    calcs = calcs if calcs is not None else entity.get("attributeCalcs") or {}

    def sub(m):
        tag, a = m.group(1), attrs(m.group(2))
        if tag == "TFTCurveTable":
            out = curve_text(entity, a, scope) or UNRESOLVED
        elif tag == "TFTAttribute":
            name = a.get("attributeID") or a.get("attributeId") or ""
            out = calc_text(calcs, name, a.get("format"))
            if out is None and a.get("fallbackRow"):
                out = curve_text(entity, {**a, "row": a["fallbackRow"]}, scope)
            out = out or UNRESOLVED
        elif tag == "img":
            return icon_name(a.get("id", ""))
        else:
            return ""
        icons = [i for i in a.get("icon", "").split(",") if i.strip()]
        if icons and tag == "TFTCurveTable" and scope != "unit":
            out += " " + " and ".join(icon_name(i) for i in icons)
        return out

    # Text shown only while an upgrade is switched off would repeat the live numbers.
    text = re.sub(r'<TFTConditionalStyle[^>]*\sactiveStyle="hide"[^>]*>(<[^/>][^>]*/>|[^<])*</>', "", text)
    text = re.sub(r"(<img [^>]*>)\s*(?=<img )", r"\1 and ", text)
    text = re.sub(r"<(/?\w*)([^>]*)>", sub, text)
    text = drop_live_counters(text)
    text = re.sub(r"[ \t]+", " ", text.replace("\r", ""))
    return re.sub(r"\n\s*\n+", "\n", text).strip()
