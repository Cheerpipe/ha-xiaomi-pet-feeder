# Card del comedero

*[Read in English](card.md)*

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/card-dark.png">
  <img src="images/card-light.png" alt="Los cuatro diseños: tile, resumen, circular y gráfico">
</picture>

La integración trae su propia card para el dashboard. Está hecha con los mismos elementos que las cards de Home Assistant (tile, termostato y sensor), así que sigue tu tema y funciona en cualquier vista, o dentro de un popup como [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card).

No hay que instalar nada ni agregar un recurso: la integración sirve la card y la carga. Si no aparece justo después de actualizar, recarga la página.

**Requiere Home Assistant 2026.12 o posterior.**

## Agregarla

Edita un dashboard, elige **Añadir tarjeta** y busca **Comedero de mascotas**. También puedes partir eligiendo cualquier entidad del comedero: los cuatro diseños aparecen entre las sugerencias.

<img src="images/card-editor.png" alt="El editor visual de la card" width="600">

Todas las opciones de más abajo están en el editor visual.

## De dónde salen los datos

Elige una de las dos opciones en **Origen de los datos**:

- **Comedero**: un comedero de esta integración. La card encuentra sus entidades, aunque las hayas renombrado.
- **Entidades**: elígelas una por una, de esta o de cualquier otra integración. Todas son opcionales; la card muestra lo que tiene. Al cambiar desde *Comedero*, el editor las completa por ti.

```yaml
type: custom:xiaomi-pet-feeder-card
device: 0123456789abcdef0123456789abcdef
```

```yaml
type: custom:xiaomi-pet-feeder-card
layout: graph
name: Luna
entities:
  bowl: sensor.peso_cuenco
  eaten: sensor.comido_hoy
  portions: input_number.porciones
  feed: script.alimentar_a_luna
  problems:
    - binary_sensor.atasco_de_comida
```

| Entidad | Dominios | Para qué sirve |
|---|---|---|
| `status` | `sensor`, `binary_sensor` | Estado del comedero. Las alertas del sensor de estado de esta integración se destacan |
| `bowl` | `sensor`, `number`, `input_number` | Comida en el cuenco |
| `eaten` | `sensor`, `number`, `input_number` | Comida consumida hoy |
| `progress` | `sensor`, `number`, `input_number` | Progreso del programa, de 0 a 100 |
| `next` | `calendar`, `sensor` (fecha y hora) | Próxima comida |
| `log` | `sensor` | El registro de alimentación de esta integración, para el gráfico. Sin él, el gráfico usa el historial de `eaten` |
| `portions` | `number`, `input_number` | Porciones a dispensar |
| `feed` | `button`, `input_button`, `script`, `scene` | Lo que ejecuta el botón para alimentar |
| `problems` | `binary_sensor` (lista) | Alertas que se muestran mientras están activas |

El botón solo ejecuta `feed`. La cantidad queda en `portions`, y es ese botón o script el que tiene que usarla, como hace el botón de esta integración.

## Opciones

| Opción | Valores | Por defecto |
|---|---|---|
| `layout` | `tile`, `overview`, `dial`, `graph` | `tile` |
| `device` | ID de un comedero | |
| `entities` | Ver más arriba | |
| `name` | Un texto, o las partes que acepta la card tile | El nombre del dispositivo |
| `icon` | Cualquier icono. Las alertas y la dispensación muestran el suyo | El cuenco |
| `color` | Un color del tema (`teal`) o un color CSS | `primary` |
| `appearance` | `card`, o `plain` para quitar el marco y el fondo, como un more-info | `card` |
| `portions_control` | `buttons`, `select`, `slider` | `select` en el resumen, `buttons` en el resto |
| `action_name` | Texto del botón para alimentar | Alimentar |
| `show_…` | `true` o `false`, ver más abajo | |
| `tap_action`, `hold_action`, `double_tap_action` | [Acciones](https://www.home-assistant.io/dashboards/actions/) | More-info al tocar |
| `icon_tap_action`, `icon_hold_action`, `icon_double_tap_action` | Acciones del icono, en la tile y el resumen | More-info al tocar |

Si están `device` y `entities` a la vez, la card usa `device`.

### Mostrar y ocultar elementos

En el editor, márcalos o desmárcalos en **Contenido → Elementos visibles**. En YAML, cada uno es una opción:

| Opción | tile | overview | dial | graph |
|---|:-:|:-:|:-:|:-:|
| `show_icon` | sí | sí | – | sí |
| `show_name` | sí | sí | sí | sí |
| `show_state` | sí | sí | sí | sí |
| `show_bowl` | sí | sí | sí | sí |
| `show_eaten` | sí | sí | sí | sí |
| `show_progress` | no | sí | sí | no |
| `show_next` | no | sí | sí | sí |
| `show_graph` | – | – | – | sí |
| `show_portions` | sí | sí | sí | sí |
| `show_feed` | sí | sí | sí | sí |

Una alerta, una dispensación en curso o un comedero no disponible reemplazan a la próxima comida mientras duran. En la tile van antes que el resto.

## Personalizarla con UIX

La card es compatible con [UIX](https://github.com/Lint-Free-Technology/uix). Sus propios estilos están en una capa de cascada de CSS, así que **tus reglas ganan sin `!important`** y con el selector más simple.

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
      color: {{ 'var(--error-color)' if states('sensor.luna_cuenco') | int(0) < 10 }};
    }
    .feed {
      --control-button-border-radius: 21px;
    }
```

El editor visual conserva las opciones de `uix` tal como están.

**Variables** (se definen en `ha-card`)

| Variable | Qué cambia |
|---|---|
| `--tile-color` | Color de acento de toda la card |
| `--feeder-button-color` | Botón para alimentar |
| `--feeder-dial-color` | Arco del diseño circular |
| `--feeder-bar-color` | Barras del gráfico |
| `--feeder-warning-color`, `--feeder-error-color` | Alertas |
| `--feature-height`, `--feature-border-radius` | Control de porciones y botón para alimentar |

**Selectores**

| Selector | Qué es |
|---|---|
| `ha-card.tile`, `.overview`, `.dial`, `.graph` | El diseño |
| `ha-card.alert`, `.alert.error`, `.dispensing`, `.unavailable`, `.plain` | El estado y la apariencia |
| `ha-tile-icon`, `ha-tile-info`, `ha-tile-badge`, `.icon` | Encabezado de la tile y del resumen |
| `.metrics`, `.metric.bowl`, `.metric.eaten`, `.metric.progress`, con `.value` y `.label` | Resumen |
| `.title`, `.gauge`, `.info`, `.foot`, `.state-line`, `.stepper`, `.amount` | Circular |
| `.header`, `.reading`, `.chart`, `.bar`, `.axis`, `.row`, `.row.alert` | Gráfico |
| `.controls`, `.portions`, `.feed` | Porciones y botón para alimentar |
