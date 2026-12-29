"""Today's feedings: the schedule matched with what the feeder did.

Xiaomi has no API for this. The app works it out on the phone, for the list of
its home screen and for the "Amount to feed" of its schedule page.
"""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass
import datetime as dt
from enum import StrEnum
from typing import Any

from .feeder import FeederStatus, FeedRecord, FeedResult, FeedSource, device_midnight
from .schedule import GRAMS_PER_PORTION

# Feedings are at least 5 minutes apart, so this can't match another one.
MATCH_SECONDS = 120


class FeedingState(StrEnum):
    """What happened with a scheduled feeding."""

    PENDING = "pending"
    DISPENSED = "dispensed"
    FAILED = "failed"
    SKIPPED = "skipped"


@dataclass(frozen=True, slots=True)
class PlannedFeeding:
    """One of today's scheduled feedings."""

    ts: int
    portions: int
    state: FeedingState
    result: FeedResult | None = None

    @property
    def grams(self) -> int:
        """Approximate weight."""
        return self.portions * GRAMS_PER_PORTION

    def as_dict(self) -> dict[str, Any]:
        """Serializable form for attributes."""
        data: dict[str, Any] = {
            "time": dt.datetime.fromtimestamp(self.ts, dt.UTC).isoformat(),
            "portions": self.portions,
            "state": self.state,
        }
        if self.state is FeedingState.FAILED:
            data["result"] = self.result
        return data


def plan_today(
    status: FeederStatus, records: Iterable[FeedRecord], now: float, delay: float
) -> list[PlannedFeeding]:
    """Today's scheduled feedings; ``delay`` is how late a record may arrive."""
    schedule = status.schedule
    if schedule is None or not schedule.auto_feed:
        return []
    midnight = device_midnight(status.tz_offset)
    dispensed = [r for r in records if r.source == FeedSource.SCHEDULE]
    plan = []
    for entry in schedule.entries:
        ts = midnight + entry.minutes * 60
        record = next((r for r in dispensed if abs(r.ts - ts) <= MATCH_SECONDS), None)
        portions, result = entry.portions, None
        if record is not None:
            # The entry may have been edited since.
            portions = record.portions or portions
            result = record.result
            ok = result == FeedResult.OK
            state = FeedingState.DISPENSED if ok else FeedingState.FAILED
        elif not entry.enabled:
            state = FeedingState.SKIPPED
        elif now < ts + delay:
            state = FeedingState.PENDING
        else:
            state, result = FeedingState.FAILED, FeedResult.UNKNOWN
        plan.append(PlannedFeeding(ts, portions, state, result))
    return plan


def food_goal(plan: Iterable[PlannedFeeding]) -> int:
    """Grams scheduled for today, without the feedings skipped today."""
    return sum(f.grams for f in plan if f.state is not FeedingState.SKIPPED)
