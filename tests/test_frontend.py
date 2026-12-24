"""The dashboard card is served by the integration and added to every page."""

from __future__ import annotations

import json
from pathlib import Path

from homeassistant.core import HomeAssistant
from pytest_homeassistant.common import MockConfigEntry
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.xiaomi_pet_feeder.const import CARD_FILE, CARD_URL

from .conftest import FakeCloud

COMPONENT = Path(__file__).parents[1] / "custom_components" / "xiaomi_pet_feeder"


async def test_card_is_served_and_loaded(
    hass: HomeAssistant,
    hass_client_no_auth: ClientSessionGenerator,
    entry: MockConfigEntry,
    cloud: FakeCloud,
    extra_js: list[str],
) -> None:
    """The page loads a URL that changes with each version and exists."""
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()

    version = json.loads((COMPONENT / "manifest.json").read_text())["version"]
    assert extra_js == [f"{CARD_URL}/{CARD_FILE}?v={version}"]

    client = await hass_client_no_auth()
    response = await client.get(extra_js[0])
    assert response.status == 200
    assert "xiaomi-pet-feeder-card" in await response.text()


async def test_reload_does_not_load_the_card_twice(
    hass: HomeAssistant, entry: MockConfigEntry, cloud: FakeCloud, extra_js: list[str]
) -> None:
    """The card belongs to the integration, not to each account."""
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert len(extra_js) == 1
