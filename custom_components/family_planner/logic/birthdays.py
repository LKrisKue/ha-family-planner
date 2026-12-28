"""Birthdays: once saved, every year – on Feb 28 when Feb 29 doesn't exist."""

from __future__ import annotations

from datetime import date
import re

# Apple stores birthdays without a year as 1604; anything that early means "year unknown"
FIRST_REAL_YEAR = 1800
_ISO = re.compile(r"^(\d{4}|-)-?(\d{2})-(\d{2})$")


# Contacts often carry a salutation or title in front of the name: "Frau Dr. Erika Muster"
_SALUTATION = re.compile(
    r"^(?:(?:herr|frau|hr|fr|mr|mrs|ms|miss|dr|prof|dipl|ing|med|rer\. nat|dipl\.-ing|mag)\.?\s+)+",
    re.IGNORECASE,
)


def clean_name(name: str) -> str:
    """'Frau Dr. Erika Muster' → 'Erika Muster'; a name that is only a salutation stays as it is."""
    name = " ".join(name.split())
    stripped = _SALUTATION.sub("", name).strip()
    return stripped or name


def parse_birthday(value: str) -> tuple[int | None, int, int]:
    """'1958-07-02' → (1958, 7, 2); '1604-07-02' or '--07-02' → (None, 7, 2)."""
    match = _ISO.match(value.strip())
    if not match:
        raise ValueError(value)
    year = int(match.group(1)) if match.group(1) != "-" else None
    month, day = int(match.group(2)), int(match.group(3))
    date(2000, month, day)  # a valid day in a leap year
    if year is not None and year < FIRST_REAL_YEAR:
        year = None
    if year is not None and date(year, month, min(day, 28)) > date.today():
        raise ValueError(value)
    return year, month, day


def _in_year(year: int, month: int, day: int) -> date:
    try:
        return date(year, month, day)
    except ValueError:  # Feb 29 in a common year
        return date(year, 2, 28)


def occurrences(birthday: dict, start: date, end: date) -> list[tuple[date, int | None]]:
    """Birthdays in [start, end) with the age reached that day (None when the year is unknown)."""
    result = []
    for year in range(start.year, end.year + 1):
        day = _in_year(year, birthday["month"], birthday["day"])
        if start <= day < end and (birthday.get("year") is None or year >= birthday["year"]):
            result.append((day, year - birthday["year"] if birthday.get("year") else None))
    return result


def display_name(birthday: dict) -> str:
    """The nickname when there is one ("Oma Gisi"), else the name."""
    return birthday.get("nickname") or birthday["name"]


def title(birthday: dict, age: int | None) -> str:
    return f"🎂 {display_name(birthday)}" + (f" ({age})" if age else "")
