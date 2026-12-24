"""Every translation follows strings.json."""

import json
from pathlib import Path
import re

import pytest

COMPONENT = Path(__file__).parent.parent / "custom_components/xiaomi_pet_feeder"
TRANSLATIONS = sorted((COMPONENT / "translations").glob("*.json"))


def flatten(node: dict, prefix: str = "") -> dict[str, str]:
    """Return the texts by their full key."""
    texts: dict[str, str] = {}
    for key, value in node.items():
        if isinstance(value, dict):
            texts |= flatten(value, f"{prefix}{key}.")
        else:
            texts[f"{prefix}{key}"] = value
    return texts


STRINGS = flatten(json.loads((COMPONENT / "strings.json").read_text("utf-8")))


@pytest.mark.parametrize("path", TRANSLATIONS, ids=lambda path: path.stem)
def test_translation(path: Path) -> None:
    """No unknown keys nor placeholders, and all of the entities' names."""
    texts = flatten(json.loads(path.read_text("utf-8")))
    assert texts.keys() <= STRINGS.keys()
    missing = STRINGS.keys() - texts.keys()
    assert not [key for key in missing if key.startswith(("entity.", "exceptions."))]
    for key, text in texts.items():
        assert text
        assert set(re.findall(r"\{\w+\}", text)) == set(re.findall(r"\{\w+\}", STRINGS[key])), key
