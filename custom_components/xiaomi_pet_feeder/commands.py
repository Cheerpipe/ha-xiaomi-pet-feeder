"""Commands shared by entities and services, with the same guards as the app."""

from __future__ import annotations

from collections.abc import Callable
from datetime import timedelta
from typing import Any

from homeassistant.exceptions import ServiceValidationError

from .api import Action, FeederStatus, FeedingSchedule, Prop, ScheduleError, device_now
from .api.schedule import MAX_PORTIONS, MIN_PORTIONS
from .const import DOMAIN
from .data import Feeder
from .entity import run_command

# The cloud receives the dispense/meal events a little after they happen.
_RECORD_REFRESH_DELAYS = (timedelta(seconds=20), timedelta(seconds=90))


def device_minutes(status: FeederStatus) -> int:
    """Minutes since midnight in device time; refuses to guess the time zone.

    It decides which feedings are stored as skipped today, so a wrong one would
    skip meals that are still to come.
    """
    if not isinstance(status.get(Prop.TIMEZONE), int | float):
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="timezone_unknown")
    now = device_now(status.tz_offset)
    return now.hour * 60 + now.minute


def refresh_records_soon(feeder: Feeder) -> None:
    """Pick up new cloud records shortly after a command."""
    feeder.records.refresh_soon(*_RECORD_REFRESH_DELAYS)


async def dispense(feeder: Feeder, portions: int) -> None:
    """Dispense food now, refusing when the app would refuse too."""
    if not MIN_PORTIONS <= portions <= MAX_PORTIONS:
        raise ServiceValidationError(
            translation_domain=DOMAIN,
            translation_key="invalid_portions",
            translation_placeholders={"min": str(MIN_PORTIONS), "max": str(MAX_PORTIONS)},
        )
    status = feeder.status.data
    if status is not None:
        if status.flag(Prop.DISPENSING):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="busy")
        if status.flag(Prop.FOOD_STUCK):
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="food_stuck")
    await run_command(feeder, feeder.api.action(Action.DISPENSE, portions))
    feeder.status.apply(Prop.DISPENSING, 1)
    await feeder.status.async_request_refresh()
    refresh_records_soon(feeder)


def current_schedule(status: FeederStatus | None) -> FeedingSchedule:
    """Plan of the feeder; refuses when it is not known."""
    schedule = status.schedule if status else None
    if schedule is None:
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="schedule_unknown")
    return schedule


async def edit_schedule(feeder: Feeder, edit: Callable[[FeederStatus], FeedingSchedule]) -> None:
    """Change the feeding plan (action 5.2, like the app).

    ``edit`` gets the plan read right now, not the last polled one: the whole
    plan is written, so anything missing from it would be deleted.
    """
    await run_command(feeder, _edit_schedule(feeder, edit))
    await feeder.status.async_request_refresh()


async def _edit_schedule(feeder: Feeder, edit: Callable[[FeederStatus], FeedingSchedule]) -> None:
    async with feeder.write_lock:
        schedule = edit(await feeder.api.read(Prop.SCHEDULE, Prop.TIMEZONE))
        try:
            schedule.validate()
        except ScheduleError as err:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key=err.key,
                translation_placeholders=err.placeholders,
            ) from err
        encoded = schedule.encode()
        await feeder.api.action(Action.WRITE_SCHEDULE, encoded)
        feeder.status.apply(Prop.SCHEDULE, encoded)


async def write_paired(
    feeder: Feeder,
    action: tuple[int, int],
    prop: tuple[int, int],
    value: Any,
    other: tuple[int, int],
    arguments: Callable[[FeederStatus], tuple[Any, Any]],
) -> None:
    """Write a setting whose action also takes another one, ``other``.

    The other one is read right now and sent back as it is, or nothing is written.
    """
    async with feeder.write_lock:
        status = await feeder.api.read(other)
        if status.get(other) is None:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key="setting_unknown"
            )
        await feeder.api.action(action, *arguments(status))
        feeder.status.apply(prop, value)
