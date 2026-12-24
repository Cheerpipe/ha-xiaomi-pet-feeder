"""Today's food goal and scheduled feedings."""

from __future__ import annotations

from datetime import timedelta

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant, State
from homeassistant.helpers import entity_registry as er
import pytest
from pytest_homeassistant.common import MockConfigEntry

from custom_components.xiaomi_pet_feeder.const import DOMAIN

from .conftest import DID, FakeCloud

# The day of the fixtures, whose schedule is 1 portion at 6, 10, 16 and 20 h
# (UTC-3). At this time only the one at 6 h was dispensed.
NOW = "2026-10-19 12:00:00+00:00"


@pytest.fixture(autouse=True)
def now(freezer: FrozenDateTimeFactory) -> FrozenDateTimeFactory:
    """Go to the day of the fixtures."""
    freezer.move_to(NOW)
    return freezer


async def setup(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    """Load the entry."""
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()


async def refresh(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    """Poll everything."""
    feeder = entry.runtime_data.feeders[DID]
    await feeder.records.async_refresh()
    await feeder.status.async_refresh()
    await hass.async_block_till_done()


def sensor(hass: HomeAssistant, key: str) -> State:
    """State from the unique id."""
    entity_id = er.async_get(hass).async_get_entity_id("sensor", DOMAIN, f"{DID}_{key}")
    assert entity_id
    state = hass.states.get(entity_id)
    assert state
    return state


def states(hass: HomeAssistant) -> list[str]:
    """What happened with each scheduled feeding."""
    return [f["state"] for f in sensor(hass, "feedings_left").attributes["feedings"]]


async def test_goal(hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud) -> None:
    """The goal is what the schedule feeds today."""
    await setup(hass, entry)
    assert sensor(hass, "food_goal").state == "40"
    assert sensor(hass, "goal_progress").state == "30"  # 12 g of 40 g
    assert sensor(hass, "dispensed_today").state == "10"
    left = sensor(hass, "feedings_left")
    assert left.state == "3"
    assert left.attributes["feedings"][0] == {
        "time": "2026-10-19T09:00:00+00:00",
        "portions": 1,
        "state": "dispensed",
    }
    assert states(hass) == ["dispensed", "pending", "pending", "pending"]


async def test_skipped_feedings_do_not_count(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """Skipping one lowers the goal, but not if it was already dispensed."""
    cloud.set_prop(5, 1, "[1,06000100,10000301,16000100,20000101]")
    await setup(hass, entry)
    assert states(hass) == ["dispensed", "pending", "skipped", "pending"]
    assert sensor(hass, "food_goal").state == "50"
    assert sensor(hass, "goal_progress").state == "24"


async def test_failed_feedings(
    hass: HomeAssistant,
    entry: MockConfigEntry,
    cloud: FakeCloud,
    now: FrozenDateTimeFactory,
) -> None:
    """A feeding without a record failed, once the record had time to arrive."""
    await setup(hass, entry)
    now.tick(timedelta(hours=1, minutes=6))  # 10:06: may not be uploaded yet
    await refresh(hass, entry)
    assert states(hass)[1] == "pending"

    now.tick(timedelta(minutes=5))
    await refresh(hass, entry)
    assert states(hass)[1] == "failed"
    assert sensor(hass, "feedings_left").state == "2"
    assert sensor(hass, "food_goal").state == "40"

    cloud.responses["feed_record"]["result"].append(
        {
            "timeZoneOffSet": -10800,
            "ts": 1792414800,  # 10:00
            "siid": 2,
            "eiid": 3,
            "params": [{"piid": 16, "value": "12"}, {"piid": 8, "value": "10"}],
        }
    )
    await refresh(hass, entry)
    feeding = sensor(hass, "feedings_left").attributes["feedings"][1]
    assert (feeding["state"], feeding["result"]) == ("failed", "food_stuck")
    assert sensor(hass, "dispensed_today").state == "10"


@pytest.mark.parametrize("schedule", ["[0,06000101]", "[1]"])
async def test_no_schedule_no_goal(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud, schedule: str
) -> None:
    """Without automatic feeding there is nothing to compare with."""
    cloud.set_prop(5, 1, schedule)
    await setup(hass, entry)
    for key in ("food_goal", "goal_progress", "feedings_left"):
        assert sensor(hass, key).state == "unavailable"
    assert sensor(hass, "dispensed_today").state == "10"


async def test_everything_skipped(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud
) -> None:
    """There is no percentage of nothing."""
    cloud.set_prop(5, 1, "[1,16000100]")
    await setup(hass, entry)
    assert sensor(hass, "food_goal").state == "0"
    assert sensor(hass, "goal_progress").state == "unknown"
