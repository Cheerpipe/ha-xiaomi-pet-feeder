# Pet feeder card

*[Leer en español](card.es.md)*

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/card-dark.png">
  <img src="images/card-light.png" alt="The four layouts: tile, overview, dial and graph">
</picture>

The integration brings its own dashboard card. It is built with the same elements as Home Assistant's cards (tile, thermostat and sensor), so it follows your theme and works in any view, or inside a popup such as [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card).

There is nothing to install or add as a resource: the integration serves the card and loads it. If you don't see it right after updating, reload the page.

**Requires Home Assistant 2026.12 or newer.**

## Add it

Edit a dashboard, choose **Add card** and search for **Pet feeder**. You can also start by choosing any entity of your feeder: the four layouts appear among the suggestions.

<img src="images/card-editor.png" alt="The card's visual editor" width="600">

Every option below is in the visual editor.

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
| `progress` | `sensor`, `number`, `input_number` | Schedule progress, from 0 to 100 |
| `next` | `calendar`, `sensor` (timestamp) | Next feeding |
| `log` | `sensor` | This integration's feeding log, for the graph. Without it, the graph uses the history of `eaten` |
| `portions` | `number`, `input_number` | Portions to dispense |
| `feed` | `button`, `input_button`, `script`, `scene` | What the feed button runs |
| `problems` | `binary_sensor` (list) | Alerts shown while they are on |

The feed button only runs `feed`. The amount goes to `portions`, and it is up to that button or script to use it, as this integration's button does.

## Options

| Option | Values | Default |
|---|---|---|
| `layout` | `tile`, `overview`, `dial`, `graph` | `tile` |
| `device` | ID of a feeder | |
| `entities` | See above | |
| `name` | A text, or the parts that the tile card accepts | The device's name |
| `icon` | Any icon. Alerts and dispensing show their own | The bowl |
| `color` | A theme color (`teal`) or a CSS color | `primary` |
| `appearance` | `card`, or `plain` for no frame or background, like a more-info | `card` |
| `portions_control` | `buttons`, `select`, `slider` | `select` in the overview, `buttons` in the rest |
| `action_name` | Text of the feed button | Feed |
| `show_…` | `true` or `false`, see below | |
| `tap_action`, `hold_action`, `double_tap_action` | [Actions](https://www.home-assistant.io/dashboards/actions/) | More-info on tap |
| `icon_tap_action`, `icon_hold_action`, `icon_double_tap_action` | Actions of the icon, in the tile and the overview | More-info on tap |

If both `device` and `entities` are set, the card uses `device`.

### Show and hide elements

In the editor, check or uncheck them in **Content → Displayed elements**. In YAML, each one is an option:

| Option | tile | overview | dial | graph |
|---|:-:|:-:|:-:|:-:|
| `show_icon` | on | on | – | on |
| `show_name` | on | on | on | on |
| `show_state` | on | on | on | on |
| `show_bowl` | on | on | on | on |
| `show_eaten` | on | on | on | on |
| `show_progress` | off | on | on | off |
| `show_next` | off | on | on | on |
| `show_graph` | – | – | – | on |
| `show_portions` | on | on | on | on |
| `show_feed` | on | on | on | on |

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
| `--feeder-warning-color`, `--feeder-error-color` | Alerts |
| `--feature-height`, `--feature-border-radius` | Portions control and feed button |

**Selectors**

| Selector | What it is |
|---|---|
| `ha-card.tile`, `.overview`, `.dial`, `.graph` | The layout |
| `ha-card.alert`, `.alert.error`, `.dispensing`, `.unavailable`, `.plain` | The state and appearance |
| `ha-tile-icon`, `ha-tile-info`, `ha-tile-badge`, `.icon` | Header of the tile and the overview |
| `.metrics`, `.metric.bowl`, `.metric.eaten`, `.metric.progress`, with `.value` and `.label` | Overview |
| `.title`, `.gauge`, `.info`, `.foot`, `.state-line`, `.stepper`, `.amount` | Dial |
| `.header`, `.reading`, `.chart`, `.bar`, `.axis`, `.row`, `.row.alert` | Graph |
| `.controls`, `.portions`, `.feed` | Portions and feed button |
