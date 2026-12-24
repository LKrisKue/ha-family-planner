"""Extracts a schema.org Recipe from a web page's JSON-LD. Pure function, no network.

Most recipe sites (Chefkoch, Lecker, EatSmarter, BBC Good Food …) publish this markup.
"""

from __future__ import annotations

import html
import json
import re
from typing import Any

_SCRIPT = re.compile(r"<script[^>]*type=[\"']?application/ld\+json[\"']?[^>]*>(.*?)</script>", re.IGNORECASE | re.DOTALL)
_TAG = re.compile(r"<[^>]*>")
_DURATION = re.compile(r"^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:\d+S)?)?$", re.IGNORECASE)


def clean_text(value: Any) -> str:
    text = _TAG.sub(" ", str(value if value is not None else ""))
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def iso_duration_to_minutes(value: Any) -> int | None:
    """'PT1H30M' → 90"""
    match = _DURATION.match(str(value or ""))
    if not match:
        return None
    days, hours, minutes = (int(g or 0) for g in match.groups())
    total = days * 1440 + hours * 60 + minutes
    return total or None


def _is_recipe(node: Any) -> bool:
    kind = node.get("@type") if isinstance(node, dict) else None
    return kind == "Recipe" or (isinstance(kind, list) and "Recipe" in kind)


def _find_recipe(node: Any) -> dict[str, Any] | None:
    if isinstance(node, list):
        for child in node:
            if found := _find_recipe(child):
                return found
        return None
    if not isinstance(node, dict):
        return None
    if _is_recipe(node):
        return node
    for key in ("@graph", "mainEntity"):
        if key in node and (found := _find_recipe(node[key])):
            return found
    return None


def _servings(recipe_yield: Any) -> int | None:
    for value in recipe_yield if isinstance(recipe_yield, list) else [recipe_yield]:
        if match := re.search(r"\d+", str(value or "")):
            return min(50, max(1, int(match[0])))
    return None


def _steps(instructions: Any) -> list[str]:
    if not instructions:
        return []
    if isinstance(instructions, str):
        parts = re.split(r"\n|<br\s*/?>|</p>|</li>", instructions, flags=re.IGNORECASE)
        return [s for s in (clean_text(p) for p in parts) if s]
    if isinstance(instructions, list):
        return [s for item in instructions for s in _steps(item)]
    if isinstance(instructions, dict):
        if "itemListElement" in instructions:  # HowToSection
            return _steps(instructions["itemListElement"])
        return _steps(instructions.get("text") or instructions.get("name"))  # HowToStep
    return []


def parse_recipe_html(page: str, source_url: str) -> dict[str, Any] | None:
    for raw in _SCRIPT.findall(page):
        text = re.sub(r"^\s*(<!--|//<!\[CDATA\[)|(-->|//\]\]>)\s*$", "", raw).strip()
        try:
            data = json.loads(text)
        except ValueError:
            continue
        recipe = _find_recipe(data)
        if not recipe:
            continue
        minutes = iso_duration_to_minutes(recipe.get("totalTime")) or (
            (iso_duration_to_minutes(recipe.get("prepTime")) or 0) + (iso_duration_to_minutes(recipe.get("cookTime")) or 0)
        ) or None
        ingredients = recipe.get("recipeIngredient") or recipe.get("ingredients") or []
        if isinstance(ingredients, str):
            ingredients = [ingredients]
        return {
            "title": clean_text(recipe.get("name"))[:100],
            "servings": _servings(recipe.get("recipeYield")),
            "prep_minutes": minutes if minutes and minutes <= 1440 else None,
            "ingredients": [i for i in (clean_text(x)[:120] for x in ingredients) if i][:100],
            "steps": [s[:1000] for s in _steps(recipe.get("recipeInstructions"))][:60],
            "source_url": source_url,
        }
    return None
