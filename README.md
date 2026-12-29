# Xiaomi Smart Pet Feeder for Home Assistant

<img src="docs/images/feeder.png" alt="Xiaomi Smart Pet Food Feeder 2" align="right" width="180">

[![Home Assistant 2026.12.2+](https://img.shields.io/badge/Home%20Assistant-2026.12.2%2B-41BDF5.svg)](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/)
[![Validate](https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/actions/workflows/validate.yml/badge.svg)](https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

*[Leer en español](README.es.md)*

A native Home Assistant integration for the **Xiaomi Smart Pet Food Feeder 2** (`xiaomi.feeder.iv2001`, and its Chinese twin `xiaomi.feeder.pi2001`).

I wrote this because the generic Xiaomi integrations only got me halfway. Dispensing worked, but "food eaten today" was always 0. The desiccant showed nothing. And after a power cut, the feed button suddenly dispensed 100 g instead of 10.

It turns out the Mi Home app doesn't read those values from the standard MIoT properties at all. It asks a separate Xiaomi service for them. So I pulled apart the app's own plugin (versions 1.0.93 and 1.1.8), checked every request against a real feeder, and rebuilt the same behaviour here. The goal is simple: **whatever the app shows, Home Assistant shows too**.

## What you get

**Sensors**
- **Food eaten today**, in grams. Computed by Xiaomi's cloud, the same number you see in the app. Its attributes have the last 30 days.
- **Food left in the bowl**: live bowl weight in grams.
- **Feeding schedule progress**, as a percentage: how far the feeder is in today's schedule.
- **Food goal today**: the food scheduled for today, without the feedings you skipped (about 10 g per portion).
- **Food goal progress**: how much of that goal your pet has eaten. It can go over 100 %.
- **Food dispensed today**, in grams, including what you dispense by hand.
- **Feedings left today**, with the state of each of today's feedings in its attributes.
- **Status**: one value with the same priority as the app's animation (dispensing, food jam, insufficient food, bowl error, …).
- **Desiccant cartridge**: sufficient, insufficient or run out, plus level and days left.
- **Today's feeding log**: every meal and dispense of the day, in the attributes.

**Alerts** (binary sensors)
- Food jam
- Insufficient food
- Food bowl error
- Low food consumption
- Time to refill
- Weight sensor error
- Food bowl full
- Dispensing
- Backup batteries (disabled by default)

**Controls**
- Dispense button, plus a *Portions to dispense* number (1–15, about 10 g each)
- Switches:
  - Automatic feeding
  - Low food consumption notification
  - Refill reminder
  - Dispensing error correction
  - Food bowl spillage prevention
  - Auto screen-off
  - Child lock
- Numbers: low food intake threshold (10–90 %) and empty food bowl duration (6–12 h)
- Select: what the feeder's screen shows (grams left, grams eaten today, or schedule progress)
- Buttons: weight calibration, dismiss alerts, reset desiccant

**Events and calendar**
- Event entities fire when food is dispensed (with source, result and portions) and when your pet eats (with grams). They make good automation triggers.
- A **Feeding** calendar shows the upcoming schedule and the last 90 days of history.

**Services**

| Service | What it does |
|---|---|
| `xiaomi_pet_feeder.dispense` | Dispense N portions now |
| `xiaomi_pet_feeder.set_schedule` | Replace the whole daily schedule |
| `xiaomi_pet_feeder.add_schedule_entry` / `remove_schedule_entry` | Edit one feeding |
| `xiaomi_pet_feeder.set_schedule_entry_today` | Skip (or restore) one feeding for today only, like the app |
| `xiaomi_pet_feeder.get_schedule` | Return the schedule |
| `xiaomi_pet_feeder.get_feeding_history` | Return meals and dispenses, up to 90 days |
| `xiaomi_pet_feeder.get_hourly_stats` / `get_daily_stats` | The data behind the app's daily and weekly charts |

Schedule edits follow the app's rules: at most 35 feedings, at least 5 minutes apart, 1–15 portions each. The current schedule is read from the feeder right before each edit, and nothing is written if it can't be read.

## Installation

**Requires Home Assistant 2026.12.2 or newer.** Earlier versions are not supported because they have [critical security vulnerabilities](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/).

### Marketplace (recommended)

The [Marketplace](https://www.home-assistant.io/integrations/marketplace) is included in Home Assistant.

1. Go to **Settings → Marketplace**.
2. Search for **Xiaomi Smart Pet Feeder**.
3. Open it and select **Install**.
4. Restart Home Assistant if it asks you to.

### Manual (alternative)

Use this method if you can't use the Marketplace. You will have to repeat these steps to update.

1. Download the source code of the [latest release](https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/releases/latest) and extract it.
2. Copy `custom_components/xiaomi_pet_feeder` into the `custom_components` folder of your Home Assistant configuration directory (create it if it doesn't exist).
3. Restart Home Assistant.

## Setup

1. Go to **Settings → Devices & services → Add integration → Xiaomi Smart Pet Feeder**.
2. Pick your **region**. It must match the one in the Xiaomi Home app (*Profile → Settings → Region*). Users in Latin America are usually on `us` or `sg`, and Europe is `de`.
3. Choose how to sign in:
   - **Username and password.** If Xiaomi asks for a captcha or a verification code (e-mail or SMS), the next screen will ask for it.
   - **QR code.** Scan it from the Xiaomi Home app (*Profile* tab → scan icon) and confirm on your phone. Use this if the password login keeps getting rejected; Xiaomi has become picky about it.
4. Select your feeders. Done.

Your password is used once and **never stored**. Home Assistant only keeps the session tokens, and renews them silently when they expire. If renewal fails one day, Home Assistant shows a "re-authenticate" prompt.

## Dashboard card

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/card-dark.png">
  <img src="docs/images/card-light.png" alt="The five layouts of the card">
</picture>

The integration includes a card with five layouts that shows the food in the bowl, the food eaten today against the goal, today's feedings and the alerts, and feeds your pet. It's loaded automatically: edit a dashboard, choose **Add card** and search for **Pet feeder**.

It takes a feeder or a set of entities, and everything can be changed in the visual editor, including which elements are shown. It can also be styled with [UIX](https://github.com/Lint-Free-Technology/uix). See the [card's documentation](docs/card.md).

A second card, **Pet feeder statistics**, shows what your pet ate each day, up to 30 days, with the average and the state of the feeder. See [its documentation](docs/stats-card.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/stats-card-dark.png">
  <img src="docs/images/stats-card-light.png" alt="The statistics card with 7, 3 and 30 days">
</picture>

## How it works, and its limits

- **It's cloud based, and it polls.**
  - Device status (bowl weight, alerts, settings) is read every **30 seconds**.
  - "Food eaten today" and the feeding log are read every **5 minutes**. The past days are read every hour.
  - The desiccant is read every 6 hours.
  - You can change the first two intervals under the integration's **Configure** button.
- **No real-time push of its own.** Xiaomi only offers push to its own official integration. On its own, this integration can therefore show events (meal, dispense) a few minutes after they happen. If you also have the official integration, see [Real-time updates](#real-time-updates-optional). Anything you trigger from Home Assistant is refreshed right away.
- **The feeder uploads meals after the pet walks away.** Even the app gets them with a short delay.
- **These are undocumented Xiaomi APIs.** They work today, but Xiaomi can change them without notice. If something breaks, please open an issue with the integration's diagnostics attached. They are already redacted.

## Real-time updates (optional)

Xiaomi pushes device events in real time only to its official [Xiaomi Home](https://github.com/XiaoMi/ha_xiaomi_home) integration. If you also have it installed and it includes the same feeder, this integration uses that push:

- It watches the official integration's event entities for the feeder: the meal event (`event.*_e_2_1`) and the dispense events (`event.*_e_2_3`, `event.*_e_2_5`).
- When one of them fires, it refreshes "food eaten today", the feeding log and the status right away instead of waiting for the next check. It checks once more 20 seconds later, in case Xiaomi's cloud stores the record a little late.
- It only reads the state of those entities. It never talks to the official integration's connection to Xiaomi, so the official entities keep working as before.
- Polling keeps running as a fallback. If the official integration is removed or its entities are unavailable, nothing breaks; updates just go back to the polling intervals.

It's **on by default** and does nothing until the official entities exist. It also picks them up if you install the official integration later. Turn it off under the integration's **Configure** button (*Real-time updates from Xiaomi Home*). That screen also tells you how many of your feeders were found in the official integration. If the count is 0, check that the feeder was added there and that its event entities are enabled.

To check that it works, look at two diagnostic sensors on the feeder's device page:

- **Update mode**:
  - `Push (real time)` when the official event entities were found and are available.
  - `Polling` otherwise.
  - Its attributes list the official entities it follows.
- **Last real-time update**: when the last event pushed by the official integration arrived. Once a meal or a dispense happens, it should show a time within seconds. If it stays empty while *Update mode* says push, open an issue with the diagnostics.

## Troubleshooting

- **"No Smart Pet Food Feeder 2 was found"**: the region is wrong. Try the others.
- **Login keeps failing**: use the QR code method.
- **Logs**: to get detailed logs, add this to `configuration.yaml`:
  ```yaml
  logger:
    logs:
      custom_components.xiaomi_pet_feeder: debug
  ```

## Development

```bash
uv venv -p 3.14 && uv pip install -r requirements_test.txt
.venv/bin/pytest
```

The tests replay real responses captured from a feeder (anonymized), covering:
- the login flows
- the RC4 request signing
- every entity
- the services
- the config, reauth and options flows
- the real-time updates from the official integration's entities

The dashboard cards are in `src/`: a file for each layout in `src/layouts/`, the statistics card in `src/stats/` and their shared parts in `src/pieces/`. The integration serves its built bundle from `custom_components/xiaomi_pet_feeder/www`. Build it and include it in the commit after changing the card:

```bash
npm ci
npm run typecheck && npm run lint && npm test
npm run build
```

## Credits

- [@Wh1terat](https://github.com/Wh1terat), for decoding the app's pet feeder API in [al-one/hass-xiaomi-miot#2415](https://github.com/al-one/hass-xiaomi-miot/issues/2415).
- [al-one/hass-xiaomi-miot](https://github.com/al-one/hass-xiaomi-miot) and [PiotrMachowski/Xiaomi-cloud-tokens-extractor](https://github.com/PiotrMachowski/Xiaomi-cloud-tokens-extractor), for years of work on the Xiaomi cloud login.

This project is not affiliated with or endorsed by Xiaomi. "Xiaomi" and "Mi Home" are trademarks of their respective owners.

## License

[MIT](LICENSE)
