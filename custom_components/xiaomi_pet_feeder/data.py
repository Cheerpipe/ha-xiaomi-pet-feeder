"""Runtime data of the Xiaomi Smart Pet Feeder integration."""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
from typing import TYPE_CHECKING

from homeassistant.config_entries import ConfigEntry

from .api import FeederApi, XiaomiCloudClient
from .coordinator import FeederRecordsCoordinator, FeederStatusCoordinator

if TYPE_CHECKING:
    from .push import OfficialEventListener


@dataclass(slots=True)
class Feeder:
    """One feeder and its coordinators."""

    did: str
    name: str
    model: str
    api: FeederApi
    status: FeederStatusCoordinator
    records: FeederRecordsCoordinator
    push: OfficialEventListener | None = None
    # Held from reading the current values to writing the new ones.
    write_lock: asyncio.Lock = field(default_factory=asyncio.Lock)


@dataclass(slots=True)
class XiaomiPetFeederData:
    """Runtime data of a config entry."""

    client: XiaomiCloudClient
    feeders: dict[str, Feeder]


type XiaomiPetFeederConfigEntry = ConfigEntry[XiaomiPetFeederData]
