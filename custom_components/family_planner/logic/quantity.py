"""Parsing and adding up amounts like "200 g", "1/2 TL", "1,5 l".

Mirrors frontend/src/lib/quantity.ts; both are checked against tests/fixtures/quantity.json.
"""

from __future__ import annotations

import math
import re
from decimal import ROUND_HALF_UP, Decimal

# Canonical unit → spellings that are recognised (lower case)
UNITS: dict[str, tuple[str, ...]] = {
    "g": ("g", "gr", "gramm"),
    "kg": ("kg", "kilo"),
    "ml": ("ml",),
    "l": ("l", "liter"),
    "EL": ("el", "essl", "esslöffel", "tbsp"),
    "TL": ("tl", "teel", "teelöffel", "tsp"),
    "Prise": ("prise", "prisen", "pinch"),
    "Msp": ("msp", "messerspitze"),
    "Stück": ("stück", "stk", "st"),
    "x": ("x",),
    "Dose": ("dose", "dosen", "can"),
    "Bund": ("bund", "bunch"),
    "Zehe": ("zehe", "zehen", "clove", "cloves"),
    "Packung": ("packung", "packungen", "pck", "pkg"),
    "Becher": ("becher",),
    "Glas": ("glas", "gläser"),
    "Tasse": ("tasse", "tassen", "cup", "cups"),
    "Scheibe": ("scheibe", "scheiben", "slice", "slices"),
    "Flasche": ("flasche", "flaschen"),
    "Beutel": ("beutel",),
    "Netz": ("netz",),
    "Tüte": ("tüte", "tüten"),
}

_LOOKUP = {spelling: unit for unit, spellings in UNITS.items() for spelling in spellings}
_UNIT_PATTERN = "|".join(sorted(map(re.escape, _LOOKUP), key=len, reverse=True))

FRACTIONS = {"½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3}
_NUMBER = r"(\d+\s*[½¼¾⅓⅔]|\d+\s+\d+/\d+|\d+/\d+|\d+(?:[.,]\d+)?|[½¼¾⅓⅔])"

_FRONT = re.compile(rf"^{_NUMBER}\s*(?:({_UNIT_PATTERN})\.?(?=\s|$))?\s*(.+)$", re.IGNORECASE)
_BACK = re.compile(rf"^(.+?)\s+{_NUMBER}\s*(?:({_UNIT_PATTERN})\.?)?$", re.IGNORECASE)

PLURALS = {
    "Zehe": "Zehen",
    "Dose": "Dosen",
    "Packung": "Packungen",
    "Tasse": "Tassen",
    "Scheibe": "Scheiben",
    "Flasche": "Flaschen",
    "Prise": "Prisen",
    "Tüte": "Tüten",
}


def parse_number(text: str) -> float | None:
    s = re.sub(r"\s+", " ", text).strip()
    if m := re.fullmatch(r"(\d+) ?([½¼¾⅓⅔])", s):
        return int(m[1]) + FRACTIONS[m[2]]
    if s in FRACTIONS:
        return FRACTIONS[s]
    if m := re.fullmatch(r"(?:(\d+) )?(\d+)/(\d+)", s):
        if int(m[3]) == 0:
            return None
        return (int(m[1]) if m[1] else 0) + int(m[2]) / int(m[3])
    try:
        value = float(s.replace(",", "."))
    except ValueError:
        return None
    return value if math.isfinite(value) else None


def canonical_unit(unit: str | None) -> str | None:
    if not unit:
        return None
    return _LOOKUP.get(unit.lower().rstrip("."), unit)


def parse_ingredient(line: str) -> dict | None:
    """'200 g Mehl' | 'Mehl 200 g' | '3 Eier' | 'Salz' → {amount, unit, name}."""
    s = re.sub(r"^[-–•*]\s*", "", re.sub(r"\s+", " ", line.strip()))
    if not s:
        return None
    m = _FRONT.match(s)
    if m and m[3].strip():
        return {"amount": parse_number(m[1]), "unit": canonical_unit(m[2]), "name": m[3].strip()}
    m = _BACK.match(s)
    if m:
        return {"amount": parse_number(m[2]), "unit": canonical_unit(m[3]), "name": m[1].strip()}
    return {"amount": None, "unit": None, "name": s}


def format_amount(amount: float | None) -> str:
    """German formatting: nice fractions below 10, otherwise at most one decimal."""
    if amount is None:
        return ""
    whole = math.floor(amount)
    rest = amount - whole
    if amount < 10:
        for symbol, value in FRACTIONS.items():
            if abs(rest - value) < 0.02:
                return f"{whole} {symbol}" if whole else symbol
    digits = 0 if amount >= 100 else 1
    rounded = float(Decimal(repr(amount)).quantize(Decimal(1).scaleb(-digits), rounding=ROUND_HALF_UP))
    if rounded == int(rounded):
        text = f"{int(rounded):,}".replace(",", ".")
    else:
        text = f"{rounded:,.{digits}f}".replace(",", " ").replace(".", ",").replace(" ", ".")
    return text


def format_quantity(amount: float | None, unit: str | None) -> str | None:
    text = format_amount(amount)
    if not text:
        return unit or None
    if not unit:
        return text
    if unit == "x":
        return f"{text}x"
    return f"{text} {PLURALS[unit] if amount and amount > 1 and unit in PLURALS else unit}"


def parse_shopping_input(text: str) -> tuple[str, str | None]:
    """Typed shopping input: '2 l Milch' → ('Milch', '2 l')."""
    parsed = parse_ingredient(text)
    if not parsed:
        return "", None
    return parsed["name"], format_quantity(parsed["amount"], parsed["unit"])


_BASE = {"kg": ("g", 1000), "l": ("ml", 1000)}


def _to_base(amount: float, unit: str | None) -> tuple[float, str | None]:
    if unit in _BASE:
        base, factor = _BASE[unit]
        return amount * factor, base
    return amount, unit


def _from_base(amount: float, unit: str | None) -> tuple[float, str | None]:
    if unit == "g" and amount >= 1000:
        return amount / 1000, "kg"
    if unit == "ml" and amount >= 1000:
        return amount / 1000, "l"
    return amount, unit


def merge_quantities(a: str | None, b: str | None) -> str | None:
    """'500 g' + '250 g' → '750 g'; otherwise '2 + 1 Bund'."""
    if not a:
        return b or None
    if not b:
        return a
    pa = parse_ingredient(f"{a} x_")
    pb = parse_ingredient(f"{b} x_")
    if pa and pb and pa["amount"] is not None and pb["amount"] is not None:
        amount_a, unit_a = _to_base(pa["amount"], pa["unit"])
        amount_b, unit_b = _to_base(pb["amount"], pb["unit"])
        if unit_a == unit_b:
            return format_quantity(*_from_base(amount_a + amount_b, unit_a))
    return f"{a} + {b}"
