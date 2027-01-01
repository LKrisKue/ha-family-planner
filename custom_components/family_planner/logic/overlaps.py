"""Timed events that overlap: a full afternoon, or two drives at once."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

# Longer events (a visit over several days) are background, not a clash
MAX_CLASH = timedelta(hours=12)


def _short(start: Any, end: Any) -> bool:
    length = end - start
    return length < MAX_CLASH if isinstance(length, timedelta) else True


def overlapping(ranges: list[tuple[Any, Any]]) -> set[int]:
    """Indexes of the ranges (start, end) that overlap at least one other; touching ends don't count"""
    result: set[int] = set()
    for i, (a_start, a_end) in enumerate(ranges):
        if not _short(a_start, a_end):
            continue
        for j in range(i + 1, len(ranges)):
            b_start, b_end = ranges[j]
            if _short(b_start, b_end) and a_start < b_end and b_start < a_end:
                result.update((i, j))
    return result
