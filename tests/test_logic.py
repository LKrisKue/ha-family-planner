"""Pure logic, checked against the same cases as the frontend."""

from __future__ import annotations

import json
import pathlib

import pytest

from custom_components.family_planner.logic.quantity import merge_quantities, parse_shopping_input
from custom_components.family_planner.logic.shopping import capitalize, guess_category

CASES = json.loads((pathlib.Path(__file__).parent / "fixtures" / "quantity.json").read_text(encoding="utf-8"))


@pytest.mark.parametrize(("text", "name", "quantity"), CASES["parse_shopping_input"])
def test_parse_shopping_input(text: str, name: str, quantity: str | None) -> None:
    assert parse_shopping_input(text) == (name, quantity)


@pytest.mark.parametrize(("a", "b", "expected"), CASES["merge_quantities"])
def test_merge_quantities(a: str | None, b: str | None, expected: str) -> None:
    assert merge_quantities(a, b) == expected


@pytest.mark.parametrize(
    ("name", "category"),
    [
        ("Bio Bananen", "produce"),
        ("Vollkornbrot", "bakery"),
        ("Pfefferminztee", "pantry"),
        ("Gurken", "produce"),
        ("Eier", "dairy"),
        ("Spülmaschinentabs", "household"),
        ("Spielzeug", "other"),
    ],
)
def test_guess_category(name: str, category: str) -> None:
    assert guess_category(name, {}) == category


def test_learned_category_wins() -> None:
    assert guess_category("Eis", {"eis": {"category": "sweets"}}) == "sweets"


def test_capitalize() -> None:
    assert capitalize("  milch   frisch ") == "Milch frisch"


def test_lists_and_punctuation() -> None:
    from custom_components.family_planner.logic.shopping import capitalize, split_list

    assert split_list("Butter, Käse; Salami\n1,5 l Milch") == ["Butter", "Käse", "Salami", "1,5 l Milch"]
    assert capitalize("butter,") == "Butter"
    assert capitalize("Bio-Eier.") == "Bio-Eier"
    assert capitalize("Senf (mittelscharf)") == "Senf (mittelscharf)"
