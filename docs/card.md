# Pet feeder card

*[Leer en español](card.es.md)*

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/card-dark.png">
  <img src="images/card-light.png" alt="The five layouts: tile, overview, dial, graph and daily plan">
</picture>

The integration brings its own dashboard card. It is built with the same elements as Home Assistant's cards (tile, thermostat and sensor), so it follows your theme and works in any view, or inside a popup such as [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card).

To see what your pet ate on other days, there is also a [statistics card](stats-card.md).

There is nothing to install or add as a resource: the integration serves the card and loads it. If you don't see it right after updating, reload the page.

**Requires Home Assistant 2026.12.2 or newer.**

## Add it

Edit a dashboard, choose **Add card** and search for **Pet feeder**. You can also start by choosing any entity of your feeder: the five layouts appear among the suggestions.

<img src="images/card-editor.png" alt="The card's visual editor" width="600">

Every option below is in the visual editor. The card is in English, Spanish, Portuguese (Portugal and Brazil), German, French and Italian, and uses the language of your Home Assistant profile.

## Layouts

- **Tile** (`tile`): the essentials in two rows, like a native tile.
- **Overview** (`overview`): the food in the bowl, the food eaten and the schedule, side by side.
- **Dial** (`dial`): the food eaten today against the goal.
- **Graph** (`graph`): what your pet ate at each hour.
- **Daily plan** (`day`): the home screen of Xiaomi's app. It has the goal's progress and a list of today's feedings (scheduled, dispensed, skipped or failed, with the reason) and of what your pet ate.

### The food goal

The goal is the food scheduled for today: the portions of today's feedings, at about 10 g each. Feedings you skip today don't count. It's the **Food goal today** sensor of the integration.

The arc of the dial and the bar of the daily plan show how much of that goal your pet has eaten. If your pet eats more than what was scheduled, for example because you fed it by hand, the arc is full and the text goes over 100 %. Without a goal, as when automatic feeding is off, the arc shows the progress of the schedule.

With height to spare, as in a popup on a phone, the dial is laid out like Home Assistant's climate more-info: the next feeding at the top, the arc in the middle, and the portions and the feed button in a row at the bottom. If the popup already has a title, hide the feeder's name with `show_name: false`.

To use a goal of your own, choose any sensor or number in grams in `goal_entity`. To have the arc always show the schedule, set `dial_value: progress`.

```yaml
type: custom:xiaomi-pet-feeder-card
layout: dial
device: 0123456789abcdef0123456789abcdef
goal_entity: input_number.luna_goal
```

## Where the data comes from

Choose one of the two in **Data source**:

- **Feeder**: a feeder of this integration. The card finds its entities, even if you renamed them.
- **Entities**: pick them one by one, from this or any other integration. All of them are optional; the card shows what it has. When you switch from *Feeder*, the editor fills them in for you.

```yaml
type: custom:xiaomi-pet-feeder-card
device: 0123456789abcdef0123456789abcdef
```

```yaml
type: custom:xiaomi-pet-feeder-card
layout: graph
name: Luna
entities:
  bowl: sensor.bowl_weight
  eaten: sensor.eaten_today
  portions: input_number.portions
  feed: script.feed_luna
  problems:
    - binary_sensor.food_jam
```

| Entity | Domains | What it is for |
|---|---|---|
| `status` | `sensor`, `binary_sensor` | State of the feeder. The alerts of this integration's status sensor are highlighted |
| `bowl` | `sensor`, `number`, `input_number` | Food in the bowl |
| `eaten` | `sensor`, `number`, `input_number` | Food eaten today |
| `goal` | `sensor`, `number`, `input_number` | Food goal for today, in grams |
| `progress` | `sensor`, `number`, `input_number` | Schedule progress, from 0 to 100 |
| `next` | `calendar`, `sensor` (timestamp) | Next feeding |
| `log` | `sensor` | This integration's feeding log, for the graph and the log of the day. Without it, the graph uses the history of `eaten` |
| `plan` | `sensor` | This integration's **Feedings left today**, for the log of the day |
| `portions` | `number`, `input_number` | Portions to dispense |
| `feed` | `button`, `input_button`, `script`, `scene` | What the feed button runs |
| `problems` | `binary_sensor` (list) | Alerts shown while they are on |

The feed button only runs `feed`. The amount goes to `portions`, and it is up to that button or script to use it, as this integration's button does.

## Options

| Option | Values | Default |
|---|---|---|
| `layout` | `tile`, `overview`, `dial`, `graph`, `day` | `tile` |
| `device` | ID of a feeder | |
| `entities` | See above | |
| `goal_entity` | With `device`, another food goal in grams | The food scheduled for today |
| `dial_value` | `goal`, `progress`: what the arc of the dial measures | `goal` |
| `name` | A text, or the parts that the tile card accepts | The device's name |
| `icon` | Any icon. Alerts and dispensing show their own | The bowl |
| `color` | A theme color (`teal`) or a CSS color | `primary` |
| `appearance` | `card`, or `plain` for no frame or background, like a more-info | `card` |
| `portions_control` | `buttons`, `select`, `slider` | `select` in the overview, `buttons` in the rest |
| `action_name` | Text of the feed button | Feed |
| `show_…` | `true` or `false`, see below | |
| `tap_action`, `hold_action`, `double_tap_action` | [Actions](https://www.home-assistant.io/dashboards/actions/) | More-info on tap |
| `icon_tap_action`, `icon_hold_action`, `icon_double_tap_action` | Actions of the icon, in the tile, the overview and the daily plan | More-info on tap |

If both `device` and `entities` are set, the card uses `device`.

### Show and hide elements

In the editor, check or uncheck them in **Content → Displayed elements**. In YAML, each one is an option:

| Option | tile | overview | dial | graph | day |
|---|:-:|:-:|:-:|:-:|:-:|
| `show_icon` | on | on | – | on | on |
| `show_name` | on | on | on | on | on |
| `show_state` | on | on | on | on | on |
| `show_bowl` | on | on | on | on | on |
| `show_eaten` | on | on | on | on | on |
| `show_goal` | off | on | on | off | on |
| `show_progress` | off | on | on | off | on |
| `show_next` | off | on | on | on | on |
| `show_graph` | – | – | – | on | – |
| `show_plan` | – | off | off | off | on |
| `show_meals` | – | off | off | off | on |
| `show_portions` | on | on | on | on | on |
| `show_feed` | on | on | on | on | on |

`show_plan` and `show_meals` make today's feeding log, like the one in Xiaomi's app: `show_plan` lists the feedings and `show_meals` what your pet ate. They can be added to every layout but the tile. In a tall popup, the dial with the log below it shows everything at a glance:

```yaml
type: custom:xiaomi-pet-feeder-card
layout: dial
device: 0123456789abcdef0123456789abcdef
show_plan: true
show_meals: true
```

An alert, a dispense in progress or an unavailable feeder replaces the next feeding while it lasts. In the tile, it comes before the rest.

## Style it with UIX

The card supports [UIX](https://github.com/Lint-Free-Technology/uix). Its own styles are in a CSS cascade layer, so **your rules win without `!important`** and with the simplest selector.

```yaml
type: custom:xiaomi-pet-feeder-card
layout: overview
device: 0123456789abcdef0123456789abcdef
uix:
  style: |
    ha-card {
      --tile-color: hotpink;
    }
    .metric.bowl .value {
      color: {{ 'var(--error-color)' if states('sensor.luna_bowl') | int(0) < 10 }};
    }
    .feed {
      --control-button-border-radius: 21px;
    }
```

The visual editor keeps the `uix` options as they are.

**Variables** (set them in `ha-card`)

| Variable | What it changes |
|---|---|
| `--tile-color` | Accent color of the whole card |
| `--feeder-button-color` | Feed button |
| `--feeder-dial-color` | Arc of the dial |
| `--feeder-bar-color` | Bars of the graph |
| `--feeder-goal-color` | Goal bar of the daily plan |
| `--feeder-list-height` | Maximum height of the log of the day, where the card has no fixed height |
| `--feeder-warning-color`, `--feeder-error-color` | Alerts |
| `--feature-height`, `--feature-border-radius` | Portions control and feed button |

**Selectors**

| Selector | What it is |
|---|---|
| `ha-card.tile`, `.overview`, `.dial`, `.graph`, `.day` | The layout |
| `ha-card.tall` | The card has height to spare, as in a popup |
| `ha-card.alert`, `.alert.error`, `.dispensing`, `.unavailable`, `.plain` | The state and appearance |
| `ha-tile-icon`, `ha-tile-info`, `ha-tile-badge`, `.icon` | Header of the tile, the overview and the daily plan |
| `.metrics`, `.metric.bowl`, `.metric.eaten`, `.metric.progress`, with `.value` and `.label` | Overview and daily plan |
| `.goal`, `.track`, `.fill` | Goal bar of the daily plan |
| `ha-card.has-day`, `.entries`, `.entry` (`.pending`, `.dispensed`, `.manual`, `.failed`, `.skipped`, `.meal`), with `.time`, `.label` and `.value` | Log of the day |
| `.title`, `.current`, `.gauge`, `.info`, `.foot`, `.state-line`, `.stepper`, `.amount` | Dial |
| `.header`, `.reading`, `.chart`, `.bar`, `.axis`, `.row`, `.row.alert` | Graph |
| `.controls`, `.portions`, `.feed` | Portions and feed button |
