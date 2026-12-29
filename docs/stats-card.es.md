# Card de estadísticas del comedero

*[Read in English](stats-card.md)*

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/stats-card-dark.png">
  <img src="images/stats-card-light.png" alt="La card con 7, 3 y 30 días">
</picture>

Lo que comió tu mascota cada día: hoy, ayer, anteayer y hasta 30 días, con el promedio, el día con más y con menos comida, la meta y el estado del comedero. Solo informa; para alimentar a tu mascota desde un dashboard está la [card del comedero](card.es.md).

La integración la sirve y la carga, así que no hay nada que instalar. Edita un dashboard, elige **Añadir tarjeta** y busca **Estadísticas del comedero**. Si no aparece justo después de actualizar, recarga la página.

**Requiere Home Assistant 2026.12.2 o posterior.**

<img src="images/stats-card-editor.png" alt="El editor visual de la card" width="600">

## Cómo leerla

- Con 2 o 3 días, cada uno tiene una fila con su nombre. Con más, cada uno es una columna.
- Toca un día para ver arriba su fecha y su cantidad. Al tocar **Máximo** o **Mínimo** vas a ese día. Con teclado, las flechas pasan de un día a otro.
- **Hoy** es un contorno, porque aún no termina. Tampoco cuenta para el promedio ni para el mínimo.
- Un día **rayado** es un día sin datos. Un día en que tu mascota no comió es un 0, no un hueco.
- La línea punteada es la meta **de hoy**. Las metas de los días anteriores no se guardan, así que la card no dice si se cumplieron.

## Elegir los días, o fijarlos

`days` es cuántos días muestra la card al cargar. El selector de la card los cambia por un momento, sin tocar las opciones.

Para mostrar siempre los mismos días, desactiva **Cambiar los días desde la card** en el editor, o `show_days_control` en YAML. Así puede ser cualquier número de 2 a 30:

```yaml
type: custom:xiaomi-pet-feeder-stats-card
device: 0123456789abcdef0123456789abcdef
days: 5
show_days_control: false
```

## De dónde salen los datos

1. **La nube de Xiaomi**, a través de la integración. Es el mismo número de la app, e incluye lo que comió tu mascota mientras Home Assistant estaba apagado. La integración guarda los últimos 30 días en el atributo `days` de **Comida consumida hoy**; los días pasados se leen cada hora.
2. **Las estadísticas a largo plazo de Home Assistant**, para los días que Xiaomi no entrega y para sensores de otras integraciones.

El historial de estados no se usa: Home Assistant lo borra a los 10 días por defecto.

Como en la otra card, elige un **Comedero** o las **Entidades** una por una:

| Entidad | Dominios | Para qué sirve |
|---|---|---|
| `eaten` | `sensor`, `number`, `input_number` | Comida consumida hoy. Si no es de esta integración, necesita estadísticas (un `state_class`) para tener los días anteriores a hoy |
| `goal` | `sensor`, `number`, `input_number` | Meta de comida de hoy |
| `status` | `sensor`, `binary_sensor` | Estado del comedero |
| `bowl` | `sensor`, `number`, `input_number` | Comida en el cuenco |
| `log` | `sensor` | El registro de alimentación de esta integración, para la última comida |
| `next` | `calendar`, `sensor` (fecha y hora) | Próxima comida |
| `dispensed` | `sensor`, `number`, `input_number` | Comida dispensada hoy |
| `desiccant` | `sensor` | Desecante |
| `problems` | `binary_sensor` (lista) | Alertas que se muestran mientras están activas |

## Opciones

| Opción | Valores | Por defecto |
|---|---|---|
| `device` | ID de un comedero | |
| `entities` | Ver más arriba | |
| `goal_entity` | Con `device`, otra meta de comida | La comida programada para hoy |
| `days` | De 2 a 30 | `7` |
| `name` | Un texto, o las partes que acepta la card tile | El nombre del dispositivo |
| `icon` | Cualquier icono. Las alertas muestran el suyo | El cuenco |
| `color` | Un color del tema (`teal`) o un color CSS | `primary` |
| `appearance` | `card`, o `plain` para quitar el marco, el fondo y el margen | `card` |
| `show_…` | `true` o `false`, ver más abajo | |
| `tap_action`, `hold_action`, `double_tap_action` | [Acciones](https://www.home-assistant.io/dashboards/actions/) | More-info al tocar |

| Elemento | Qué es | Por defecto |
|---|---|:-:|
| `show_icon`, `show_name` | Encabezado | sí |
| `show_total` | Comida del día elegido | sí |
| `show_days_control` | Selector para cambiar los días | sí |
| `show_chart` | Gráfico de cada día | sí |
| `show_goal` | Línea de la meta | sí |
| `show_average`, `show_highest`, `show_lowest` | Resumen de los días que se muestran | sí |
| `show_state` | Alertas y estado, cuando hay algo que decir | sí |
| `show_bowl`, `show_last_meal` | Comida en el cuenco y última comida | sí |
| `show_next`, `show_dispensed`, `show_desiccant` | Próxima comida, comida dispensada hoy y desecante | no |

## En un popup

<img src="images/stats-card-popup.png" alt="La card en un popup en el teléfono" width="300">

Con [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card), la card puede reemplazar el more-info de un sensor. El popup ya tiene título y margen, así que oculta los de la card:

```yaml
type: custom:more-info-popup-card
popup_id: luna_stats
entity: sensor.luna_comida_consumida_hoy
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

Con `layout: panel` el popup no tiene margen: deja `appearance` como está, y la card trae el suyo y usa todo el alto.

## Tamaños

La card se adapta a su ancho: media sección en un teléfono, una sección, o una de ancho completo, donde el resumen va al lado del gráfico. En una vista de secciones, su tamaño se cambia en la pestaña **Diseño**.

## Personalizarla con UIX

La card es compatible con [UIX](https://github.com/Lint-Free-Technology/uix). Sus propios estilos están en una capa de cascada de CSS, así que **tus reglas ganan sin `!important`**.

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

**Variables** (defínelas en `ha-card`)

| Variable | Qué cambia |
|---|---|
| `--tile-color` | Color de acento de toda la card |
| `--feeder-bar-color` | Barras |
| `--feeder-today-color` | Barra de hoy |
| `--feeder-bar-width` | Ancho máximo de las columnas |
| `--feeder-goal-line-color` | Línea de la meta |
| `--feeder-warning-color`, `--feeder-error-color` | Alertas |
| `--feature-height`, `--feature-border-radius` | Selector de días |

**Selectores**

| Selector | Qué es |
|---|---|
| `ha-card.stats` | La card. También `.tall` (le sobra alto), `.plain`, `.alert`, `.error` y `.unavailable` |
| `.header`, `.name`, `.icon` | Encabezado |
| `.reading`, `.unit` | Comida del día elegido |
| `.days-control` | Selector de días |
| `.chart.days-rows`, `.chart.days-columns` | Gráfico, con filas o columnas |
| `.day` (`.today`, `.selected`, `.no-data`), `.bar`, `.amount`, `.axis` | Cada día. `[data-date="2026-12-25"]` es uno de ellos |
| `.goal-line`, `.goal-key` | Línea de la meta y su nombre |
| `.metrics`, `.metric.average`, `.metric.highest`, `.metric.lowest`, con `.value` y `.label` | Resumen |
| `.rows`, `.row`, `.row.alert`, con `.label` y `.value` | Estado del comedero |
| `.main`, `.side` | Las dos partes de la card ancha |

El tamaño de cada barra está en su variable `--size`, para reglas como `height: calc(var(--size) * 0.9)`.
