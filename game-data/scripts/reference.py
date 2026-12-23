"""Read agrim's Set 19 reference (markdown) into structured data."""
import re


def norm(name):
    return re.sub(r"[^a-z0-9+#]", "", name.lower().replace("’", "'"))


def numbers(text):
    """Every number in a text, as a set. '10,000' is one number and 'a/b/c' is three."""
    text = re.sub(r"(?<=\d),(?=\d{3})", "", text)
    text = re.sub(r"\[[^\]]*\]", "", text)
    return {round(float(n), 3) for n in re.findall(r"(?<![\w.])\d+(?:\.\d+)?(?!\d|\.\d|st\b|nd\b|rd\b|th\b)", text)}


def parse_table(lines):
    rows = [[c.strip().replace("**", "") for c in l.strip().strip("|").split("|")] for l in lines]
    header, body = rows[0], rows[2:]
    return [dict(zip(header, r)) for r in body]


def split(md, level):
    """Split markdown on headings of one level: [(title, body)]."""
    parts = re.split(rf"^{'#' * level} (.+)$", md, flags=re.M)
    return list(zip(parts[1::2], parts[2::2]))


def tables(body):
    """All tables in a section, each with the bold caption above it if there is one."""
    out, caption, block = [], None, []
    for line in body.split("\n") + [""]:
        if line.startswith("|"):
            block.append(line)
            continue
        if block:
            out.append({"caption": caption, "rows": parse_table(block)})
            block, caption = [], None
        if m := re.match(r"^\*\*(.+?)\*\*$", line.strip()):
            caption = m.group(1)
    return out


def prose(body):
    return "\n".join(l for l in body.strip().split("\n") if not l.startswith("|")).strip()


def parse(md):
    sections = {t.split(". ", 1)[-1]: b for t, b in split(md, 2)}
    return {
        "basics": {t: {"text": prose(b), "tables": tables(b)} for t, b in split(sections["Game basics"], 3)},
        "champions": parse_champions(sections["Champions"]),
        "traits": parse_traits(sections["Traits"]),
        "items": parse_items(sections["Items"]),
        "augments": parse_augments(sections["Augments"]),
        "augment_rewards": parse_rewards(sections["Augments"]),
        "encounters": {r["Encounter"]: {"chance": r["Chance"], "effect": r["Effect"]}
                       for r in tables(sections["Encounters"])[0]["rows"]},
        "encounter_tables": {t: {"text": prose(b), "tables": tables(b)} for t, b in split(sections["Encounters"], 3)},
        "not_published": [l[2:] for l in sections["Not published"].split("\n") if l.startswith("- ")],
    }


def parse_champions(body):
    out = {}
    for group, champs in split(body, 3):
        cost = int(group.split("-")[0])
        for name, text in split(champs, 4):
            stats = re.search(r"\*\*Stats:\*\* (.+)", text).group(1)
            c = {"cost": cost, "role": stats.split(" · ")[0], "traits": re.search(r"^\*(.+)\*$", text, re.M).group(1).split(" · ")}
            for key, pattern in {
                "hp": r"Health ([\d./]+)", "ad": r"\bAD ([\d./]+)", "attack_speed": r"Attack Speed ([\d.]+)",
                "armor": r"Armor (\d+)", "mr": r"MR (\d+)", "range": r"Range (\d+)", "mana": r"Mana (\d+/\d+)",
            }.items():
                m = re.search(pattern, stats)
                c[key] = [float(x) for x in m.group(1).split("/")] if m else None
            lines = [l for l in text.split("\n") if l.startswith("- **") and not l.startswith("- **Stats")]
            unlock = [l for l in lines if l.startswith("- **Unlock:**")]
            c["unlock"] = unlock[0][len("- **Unlock:** "):].replace("**", "") if unlock else None
            abilities = [l for l in lines if l not in unlock]
            c["ability"] = re.sub(r"^- \*\*.+?\*\* ?", "", abilities[0]) if abilities else ""
            c["notes"] = [l[2:].replace("**", "") for l in abilities[1:]]
            c["tables"] = tables(text)
            out[name] = c
    return out


def parse_traits(body):
    out = {}
    for _, group in split(body, 3):
        for name, text in split(group, 4):
            tiers = {}
            for l in text.split("\n"):
                if m := re.match(r"^- \((\d+)[^)]*\)", l):
                    tiers.setdefault(m.group(1), []).append(l[2:].replace("**", ""))
            for part in name.split(", "):
                out[part] = {"text": prose(text), "tiers": tiers, "tables": tables(text)}
    return out


def parse_items(body):
    out = {}
    for group, text in split(body, 3):
        for line in text.split("\n"):
            m = re.match(r"^- \*\*(.+?):?\*\*(?: (\([^)]*\+[^)]*\)))?(?: · ([^:]+))?:? ?(.*)$", line)
            if m and group != "Completed items" or m and (m.group(2) or m.group(3)):
                out[m.group(1)] = {"group": group, "recipe": m.group(2), "stats": m.group(3) or "", "text": m.group(4)}
    return out


def parse_augments(body):
    out = {}
    for tier, text in split(body, 3):
        if tier not in ("Silver", "Gold", "Prismatic"):
            continue
        for line in text.split("\n"):
            m = re.match(r"^- \*\*(.+?)\*\*(.*)$", line)
            if m:
                name, rest = m.groups()
                head = re.match(r"^((?: \*?\([^)]*\)\*?)*):? ?", rest).group(0)
                variants = re.findall(r"\(\d-\d\)", rest[len(head):])
                rounds = re.findall(r"\d-\d", head) + [r.strip("()") for r in variants]
                out[(tier, name)] = {"rounds": rounds, "disabled": "disabled" in head, "hero": "hero augment" in head,
                                     "text": rest[len(head):]}
    return out


def parse_rewards(body):
    out = {}
    for group, text in split(body, 3):
        if group == "Cheat Code rewards":
            out["Cheat Code"] = {"text": prose(text), "tables": tables(text)}
        if group == "Augment reward tables":
            out.update({t: {"text": prose(b), "tables": tables(b)} for t, b in split(text, 4)})
    return out
