# Pet feeder statistics card

*[Leer en español](stats-card.es.md)*

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/stats-card-dark.png">
  <img src="images/stats-card-light.png" alt="The card with 7, 3 and 30 days">
</picture>

What your pet ate each day: today, yesterday, the day before and up to 30 days, with the average, the highest and lowest day, the goal and the state of the feeder. It only informs; to feed your pet from a dashboard there is the [pet feeder card](card.md).

The integration serves it and loads it, so there is nothing to install. Edit a dashboard, choose **Add card** and search for **Pet feeder statistics**. If you don't see it right after updating, reload the page.

**Requires Home Assistant 2026.12.2 or newer.**

<img src="images/stats-card-editor.png" alt="The card's visual editor" width="600">

## How to read it

- With 2 or 3 days, each one has a row with its name. With more, each one is a column.
- Tap a day to see its date and its amount at the top. Tapping **Highest** or **Lowest** goes to that day. With a keyboard, the arrows go from one day to the next.
- **Today** is an outline, because it isn't over. It isn't in the average or the lowest day either.
- A **striped** day is one without data. A day in which your pet ate nothing is a 0, not a gap.
- The dashed line is **today's** goal. The goals of past days aren't kept, so the card doesn't say whether they were met.

## Choose the days, or fix them

`days` is how many days the card shows when it loads. The control in the card changes them for a while, without touching the options.

To always show the same days, turn off **Change the days in the card** in the editor, or `show_days_control` in YAML. Then the days can be any number from 2 to 30:

```yaml
type: custom:xiaomi-pet-feeder-stats-card
device: 0123456789abcdef0123456789abcdef
days: 5
show_days_control: false
```

## Where the data comes from

1. **Xiaomi's cloud**, through the integration. It's the same number as in the app, and it includes what your pet ate while Home Assistant was off. The integration keeps the last 30 days in the `days` attribute of **Food eaten today**; the past days are read every hour.
2. **Home Assistant's long-term statistics**, for the days that Xiaomi doesn't give, and for sensors of other integrations.

The state history isn't used: Home Assistant deletes it after 10 days by default.

As in the other card, choose a **Feeder**, or pick the **Entities** one by one:

| Entity | Domains | What it is for |
|---|---|---|
| `eaten` | `sensor`, `number`, `input_number` | Food eaten today. If it isn't from this integration, it needs statistics (a `state_class`) to have the days before today |
| `goal` | `sensor`, `number`, `input_number` | Food goal for today |
| `status` | `sensor`, `binary_sensor` | State of the feeder |
| `bowl` | `sensor`, `number`, `input_number` | Food in the bowl |
| `log` | `sensor` | This integration's feeding log, for the last meal |
| `next` | `calendar`, `sensor` (timestamp) | Next feeding |
| `dispensed` | `sensor`, `number`, `input_number` | Food dispensed today |
| `desiccant` | `sensor` | Desiccant |
| `problems` | `binary_sensor` (list) | Alerts shown while they are on |

## Options

| Option | Values | Default |
|---|---|---|
| `device` | ID of a feeder | |
| `entities` | See above | |
| `goal_entity` | With `device`, another food goal | The food scheduled for today |
| `days` | From 2 to 30 | `7` |
| `name` | A text, or the parts that the tile card accepts | The device's name |
| `icon` | Any icon. Alerts show their own | The bowl |
| `color` | A theme color (`teal`) or a CSS color | `primary` |
| `appearance` | `card`, or `plain` for no frame, background or margin | `card` |
| `show_…` | `true` or `false`, see below | |
| `tap_action`, `hold_action`, `double_tap_action` | [Actions](https://www.home-assistant.io/dashboards/actions/) | More-info on tap |

| Element | What it is | Default |
|---|---|:-:|
| `show_icon`, `show_name` | Header | on |
| `show_total` | Food of the chosen day | on |
| `show_days_control` | Control to change the days | on |
| `show_chart` | Graph of each day | on |
| `show_goal` | Line of the goal | on |
| `show_average`, `show_highest`, `show_lowest` | Summary of the days shown | on |
| `show_state` | Alerts and state, when there is something to say | on |
| `show_bowl`, `show_last_meal` | Food in the bowl and last meal | on |
| `show_next`, `show_dispensed`, `show_desiccant` | Next feeding, food dispensed today and desiccant | off |

## In a popup

<img src="images/stats-card-popup.png" alt="The card in a popup on a phone" width="300">

With [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card), the card can replace the more-info of a sensor. The popup already has a title and a margin, so hide the card's:

```yaml
type: custom:more-info-popup-card
popup_id: luna_stats
entity: sensor.luna_food_eaten_today
replace_more_info: true
name: Luna
cards:
  - type: custom:xiaomi-pet-feeder-stats-card
    device: 0123456789abcdef0123456789abcdef
    appearance: plain
    show_name: false
    show_icon: false
    tap_action:
      action: none
```

With `layout: panel` the popup has no margin: leave `appearance` as it is, and the card brings its own and uses the whole height.

## Sizes

The card adapts to its width: half a section on a phone, a section, or a full width one, where the summary goes next to the graph. In a sections view, change its size in the **Layout** tab.

## Style it with UIX

The card supports [UIX](https://github.com/Lint-Free-Technology/uix). Its own styles are in a CSS cascade layer, so **your rules win without `!important`**.

```yaml
type: custom:xiaomi-pet-feeder-stats-card
device: 0123456789abcdef0123456789abcdef
uix:
  style: |
    ha-card {
      --tile-color: hotpink;
      --feeder-bar-width: 14px;
    }
    .bar {
      border-radius: 7px;
    }
    .metric.average .value {
      color: var(--success-color);
    }
```

**Variables** (set them in `ha-card`)

| Variable | What it changes |
|---|---|
| `--tile-color` | Accent color of the whole card |
| `--feeder-bar-color` | Bars |
| `--feeder-today-color` | Today's bar |
| `--feeder-bar-width` | Maximum width of the columns |
| `--feeder-goal-line-color` | Line of the goal |
| `--feeder-warning-color`, `--feeder-error-color` | Alerts |
| `--feature-height`, `--feature-border-radius` | Control of the days |

**Selectors**

| Selector | What it is |
|---|---|
| `ha-card.stats` | The card. Also `.tall` (height to spare), `.plain`, `.alert`, `.error` and `.unavailable` |
| `.header`, `.name`, `.icon` | Header |
| `.reading`, `.unit` | Food of the chosen day |
| `.days-control` | Control of the days |
| `.chart.days-rows`, `.chart.days-columns` | Graph, with rows or columns |
| `.day` (`.today`, `.selected`, `.no-data`), `.bar`, `.amount`, `.axis` | Each day. `[data-date="2026-12-25"]` is one of them |
| `.goal-line`, `.goal-key` | Line of the goal and its name |
| `.metrics`, `.metric.average`, `.metric.highest`, `.metric.lowest`, with `.value` and `.label` | Summary |
| `.rows`, `.row`, `.row.alert`, with `.label` and `.value` | State of the feeder |
| `.main`, `.side` | The two parts of the wide card |

The size of each bar is in its `--size` variable, for rules such as `height: calc(var(--size) * 0.9)`.
