"""Serves the dashboard card and loads it on every page.

The card ships with the integration, so there is no dashboard resource to add
or update: a new release of the integration brings its card.
"""

from __future__ import annotations

from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import CARD_FILE, CARD_URL, DOMAIN


async def async_setup_frontend(hass: HomeAssistant) -> None:
    """Serve the card's bundle and add it to every page."""
    await hass.http.async_register_static_paths(
        [StaticPathConfig(CARD_URL, str(Path(__file__).parent / "www"), cache_headers=False)]
    )
    integration = await async_get_integration(hass, DOMAIN)
    # The version makes browsers and the app fetch each release once.
    add_extra_js_url(hass, f"{CARD_URL}/{CARD_FILE}?v={integration.version}")
