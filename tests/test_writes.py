"""Nothing is written from values that were not read from the feeder."""

from __future__ import annotations

import asyncio
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import device_registry as dr, entity_registry as er
import pytest
from pytest_homeassistant.common import MockConfigEntry

from custom_components.xiaomi_pet_feeder.const import DOMAIN

from .conftest import DID, FakeCloud

FOOD_LOW = (2, 6)
SCHEDULE = (5, 1)
REFILL_REMINDER = (5, 3)
LOW_INTAKE_THRESHOLD = (5, 5)
LOW_INTAKE_NOTIFY = (5, 6)
EMPTY_BOWL_HOURS = (5, 10)
TIMEZONE = (5, 17)

ENTRIES = [{"time": "18:00", "portions": 2}]


@pytest.fixture(autouse=True)
def now(freezer: FrozenDateTimeFactory) -> None:
    """09:00 for the feeder (UTC-3), whose feedings are at 6, 10, 16 and 20 h."""
    freezer.move_to("2026-10-19 12:00:00+00:00")


async def setup(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    """Load the entry."""
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()


def eid(hass: HomeAssistant, platform: str, key: str) -> str:
    """Entity id from the unique id."""
    entity_id = er.async_get(hass).async_get_entity_id(platform, DOMAIN, f"{DID}_{key}")
    assert entity_id
    return entity_id


async def call(
    hass: HomeAssistant, entry: MockConfigEntry, target: str, service: str, **data: Any
) -> Any:
    """Call a service of an entity ("switch.key") or of the integration ("")."""
    if target:
        platform, key = target.split(".")
        await hass.services.async_call(
            platform, service, {"entity_id": eid(hass, platform, key), **data}, blocking=True
        )
        return None
    device = dr.async_get(hass).async_get_device_by_identifier((DOMAIN, DID), entry.entry_id)
    read = service.startswith("get_")
    return await hass.services.async_call(
        DOMAIN, service, {"device_id": device.id, **data}, blocking=True, return_response=read
    )


def written(cloud: FakeCloud) -> list[list[Any]]:
    """Arguments of the actions sent so far."""
    return [c["params"]["in"] for c in cloud.calls_to("/miotspec/action")]


@pytest.mark.parametrize("before_setup", [True, False])
@pytest.mark.parametrize(
    ("missing", "error", "target", "service", "data"),
    [
        (SCHEDULE, "schedule_unknown", "switch.auto_feed", "turn_on", {}),
        (SCHEDULE, "schedule_unknown", "switch.auto_feed", "turn_off", {}),
        (SCHEDULE, "schedule_unknown", "", "add_schedule_entry", ENTRIES[0]),
        (SCHEDULE, "schedule_unknown", "", "remove_schedule_entry", {"time": "10:00"}),
        (
            SCHEDULE,
            "schedule_unknown",
            "",
            "set_schedule_entry_today",
            {"time": "10:00", "enabled": False},
        ),
        (SCHEDULE, "schedule_unknown", "", "set_schedule", {"entries": ENTRIES}),
        (TIMEZONE, "timezone_unknown", "switch.auto_feed", "turn_on", {}),
        (TIMEZONE, "timezone_unknown", "", "add_schedule_entry", ENTRIES[0]),
        (
            TIMEZONE,
            "timezone_unknown",
            "",
            "set_schedule",
            {"entries": ENTRIES, "auto_feed": True},
        ),
        (
            LOW_INTAKE_THRESHOLD,
            "setting_unknown",
            "switch.low_intake_notification",
            "turn_on",
            {},
        ),
        (EMPTY_BOWL_HOURS, "setting_unknown", "switch.refill_reminder", "turn_off", {}),
        (
            LOW_INTAKE_NOTIFY,
            "setting_unknown",
            "number.low_intake_threshold",
            "set_value",
            {"value": 50},
        ),
    ],
)
async def test_refused(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    cloud: FakeCloud,
    before_setup: bool,
    missing: tuple[int, int],
    error: str,
    target: str,
    service: str,
    data: dict[str, Any],
) -> None:
    """Whether the value was never read or it is only missing now."""
    if before_setup:
        cloud.fail_prop(*missing)
    await setup(hass, entry)
    cloud.fail_prop(*missing)
    with pytest.raises(ServiceValidationError) as err:
        await call(hass, entry, target, service, **data)
    assert err.value.translation_key == error
    assert not written(cloud)


async def test_bowl_hours_refused_without_the_reminder(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """The number is unavailable if it was never read, so it can only fail later."""
    await setup(hass, entry)
    cloud.fail_prop(*REFILL_REMINDER)
    with pytest.raises(ServiceValidationError):
        await call(hass, entry, "number.empty_bowl_duration", "set_value", value=9)
    assert not written(cloud)


async def test_damaged_schedule_is_not_written_back(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """The feedings that are not understood would be deleted."""
    cloud.set_prop(*SCHEDULE, "[1,06000101,1000010]")
    await setup(hass, entry)
    with pytest.raises(ServiceValidationError):
        await call(hass, entry, "", "add_schedule_entry", **ENTRIES[0])
    assert not written(cloud)


async def test_whole_schedule_needs_no_previous_one(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """Everything is given, so nothing is made up."""
    cloud.fail_prop(*SCHEDULE)
    await setup(hass, entry)
    await call(hass, entry, "", "set_schedule", entries=ENTRIES, auto_feed=True)
    assert written(cloud) == [["[1,18000201]"]]


async def test_auto_feed_off_needs_no_time_zone(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """It doesn't change what is skipped today."""
    await setup(hass, entry)
    cloud.fail_prop(*TIMEZONE)
    await call(hass, entry, "switch.auto_feed", "turn_off")
    assert written(cloud) == [["[0,06000101,10000101,16000101,20000101]"]]


async def test_unknown_schedule_is_not_shown_as_off(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """Neither the switch, the status nor the service."""
    cloud.fail_prop(*SCHEDULE)
    cloud.set_prop(*FOOD_LOW, 0)  # alerts go first in the status
    await setup(hass, entry)
    assert hass.states.get(eid(hass, "switch", "auto_feed")).state == "unknown"
    assert hass.states.get(eid(hass, "sensor", "status")).state == "unknown"
    for key in ("schedule_progress", "food_goal", "goal_progress", "feedings_left"):
        assert hass.states.get(eid(hass, "sensor", key)).state == "unavailable"
    with pytest.raises(ServiceValidationError):
        await call(hass, entry, "", "get_schedule")


async def test_changes_made_in_the_app_are_kept(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """The values come from the feeder, not from the last poll."""
    await setup(hass, entry)
    cloud.set_prop(*SCHEDULE, "[1,06000101,22000501]")
    cloud.set_prop(*LOW_INTAKE_THRESHOLD, 70)
    await call(hass, entry, "", "add_schedule_entry", **ENTRIES[0])
    await call(hass, entry, "switch.low_intake_notification", "turn_on")
    assert written(cloud) == [["[1,06000101,18000201,22000501]"], [70, True]]


async def test_nothing_written_when_the_read_fails(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """The last polled schedule may be old."""
    await setup(hass, entry)
    cloud.overrides["/miotspec/prop/get"] = {"code": -8, "message": "boom"}
    with pytest.raises(HomeAssistantError):
        await call(hass, entry, "", "add_schedule_entry", **ENTRIES[0])
    assert not written(cloud)


async def test_simultaneous_edits_do_not_overwrite_each_other(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Each one starts from what the previous one wrote."""
    await setup(hass, entry)
    post = cloud.post

    async def slow_post(client: Any, path: str, data: Any) -> tuple[int, Any]:
        response = await post(client, path, data)
        await asyncio.sleep(0)
        if path == "/miotspec/action":
            cloud.set_prop(*SCHEDULE, data["params"]["in"][0])
        return response

    monkeypatch.setattr(cloud, "post", slow_post)
    await asyncio.gather(
        call(hass, entry, "", "add_schedule_entry", time="12:00", portions=1),
        call(hass, entry, "", "add_schedule_entry", time="18:00", portions=2),
    )
    assert written(cloud)[-1] == ["[1,06000101,10000101,12000101,16000101,18000201,20000101]"]
