"""Put the current game data and core.js into template.html. Run after each game data rebuild."""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from roll_odds import load


def page_data():
    rules, champions, patch = load()
    return {
        "patch": patch,
        "odds": rules["shop_odds_percent_by_level"],
        "rerollGold": rules["reroll_gold"],
        "champions": [{"id": c["id"], "name": c["name"], "cost": c["cost"], "pool": c["copies_in_pool"],
                       "unlockable": bool(c["unlock"]), "unlock": c["unlock"]} for c in champions],
    }


if __name__ == "__main__":
    html = (HERE / "template.html").read_text()
    core = (HERE / "core.js").read_text().split("if (typeof module")[0]
    data = json.dumps(page_data(), ensure_ascii=False).replace("</", "<\\/")
    (HERE / "roll_odds.html").write_text(html.replace("/*DATA*/null", data).replace("/*CORE*/", core))
    print("Wrote", HERE / "roll_odds.html")
