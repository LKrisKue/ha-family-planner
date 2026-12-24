"""Shopping list rules: category guessing, names, adding with merge.

Mirrors the category vocabulary of frontend/src/lib/shopping.ts.
"""

from __future__ import annotations

import re

# Starter vocabulary (German) for items the family has never bought.
# After that the learned category from the suggestions always wins.
WORDS = {
    "produce": "apfel äpfel banane birne orange mandarine zitrone limette traube trauben erdbeere himbeere blaubeere heidelbeere kiwi mango ananas melone tomate gurke paprika zucchini aubergine karotte möhre kartoffel zwiebel knoblauch lauch porree salat rucola spinat brokkoli blumenkohl kohl kohlrabi pilze champignons avocado ingwer petersilie basilikum schnittlauch radieschen sellerie mais kürbis obst gemüse",
    "bakery": "brot brötchen toast toastbrot baguette brezel croissant knäckebrot wraps tortilla kuchen semmel",
    "dairy": "milch hafermilch butter käse gouda mozzarella parmesan feta frischkäse quark joghurt sahne schmand crème creme eier ei skyr kefir buttermilch margarine",
    "meat_fish": "hack hackfleisch hähnchen huhn hühnchen pute schnitzel steak wurst würstchen salami schinken aufschnitt speck bacon lachs fisch thunfisch garnelen fleisch",
    "pantry": "nudeln spaghetti pasta reis mehl zucker salz pfeffer öl olivenöl essig senf ketchup mayo mayonnaise brühe linsen bohnen kichererbsen dosentomaten passata tomatenmark müsli haferflocken cornflakes honig marmelade nutella nüsse gewürz backpulver hefe kaffee tee",
    "frozen": "tiefkühl tk pizza eis eiscreme pommes fischstäbchen erbsen tiefkühlgemüse",
    "sweets": "schokolade chips gummibärchen kekse süßigkeiten snacks popcorn riegel salzstangen",
    "drinks": "wasser sprudel mineralwasser saft apfelsaft orangensaft cola limo limonade bier wein sekt schorle",
    "toiletries": "zahnpasta zahnbürste shampoo duschgel seife deo windeln feuchttücher sonnencreme taschentücher toilettenpapier klopapier pflaster tampons binden rasierer",
    "household": "spülmittel spülmaschinentabs tabs waschmittel weichspüler müllbeutel alufolie frischhaltefolie backpapier küchenrolle schwamm putzmittel glühbirne batterien kerzen",
}

LEXICON: dict[str, str] = {}
for _category, _words in WORDS.items():
    for _word in _words.split():
        LEXICON.setdefault(_word, _category)


def normalize(name: str) -> str:
    return re.sub(r"\s+", " ", name.strip()).lower()


def capitalize(name: str) -> str:
    name = re.sub(r"\s+", " ", name.strip())
    return name[:1].upper() + name[1:]


def _singular_forms(word: str) -> list[str]:
    """Rough reduction of German plurals: Gurken → Gurke, Bananen → Banane, Eier → Ei."""
    forms = [re.sub(pattern, "", word) for pattern in (r"n$", r"en$", r"e$", r"s$", r"er$")]
    return [f for f in forms if f != word and len(f) >= 2]


def guess_category(name: str, learned: dict[str, dict]) -> str:
    key = normalize(name)
    if key in learned:
        return learned[key]["category"]
    # Single words from the back ("Bio Bananen"), also without plural ending,
    # then word endings ("Vollkornbrot", "Pfefferminztee")
    for word in reversed(key.split(" ")):
        for form in (word, *_singular_forms(word)):
            if form in LEXICON:
                return LEXICON[form]
    for word, category in LEXICON.items():
        if len(word) >= 3 and key.endswith(word):
            return category
    return "other"
