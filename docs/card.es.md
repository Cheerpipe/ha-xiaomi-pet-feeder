# Card del comedero

*[Read in English](card.md)*

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/card-dark.png">
  <img src="images/card-light.png" alt="Los cinco diseños: tile, resumen, circular, gráfico y plan del día">
</picture>

La integración trae su propia card para el dashboard. Está hecha con los mismos elementos que las cards de Home Assistant (tile, termostato y sensor), así que sigue tu tema y funciona en cualquier vista, o dentro de un popup como [More-Info Popup Card](https://github.com/Cheerpipe/ha-more-info-popup-card).

Para ver lo que comió tu mascota otros días, también hay una [card de estadísticas](stats-card.es.md).

No hay que instalar nada ni agregar un recurso: la integración sirve la card y la carga. Si no aparece justo después de actualizar, recarga la página.

**Requiere Home Assistant 2026.12.2 o posterior.**

## Agregarla

Edita un dashboard, elige **Añadir tarjeta** y busca **Comedero de mascotas**. También puedes partir eligiendo cualquier entidad del comedero: los cinco diseños aparecen entre las sugerencias.

<img src="images/card-editor.png" alt="El editor visual de la card" width="600">

Todas las opciones de más abajo están en el editor visual. La card está en español, inglés, portugués (Portugal y Brasil), alemán, francés e italiano, y usa el idioma de tu perfil de Home Assistant.

## Diseños

- **Tile** (`tile`): lo esencial en dos filas, como una tile nativa.
- **Resumen** (`overview`): la comida en el cuenco, la consumida y el programa, uno al lado del otro.
- **Circular** (`dial`): la comida consumida hoy frente a la meta.
- **Gráfico** (`graph`): lo que comió tu mascota en cada hora.
- **Plan del día** (`day`): la pantalla principal de la app de Xiaomi. Tiene el avance de la meta y una lista con las comidas de hoy (programadas, dispensadas, omitidas o fallidas, con el motivo) y con lo que comió tu mascota.

### La meta de comida

La meta es la comida programada para hoy: las porciones de las comidas de hoy, a unos 10 g cada una. Las comidas que omites hoy no cuentan. Es el sensor **Meta de comida de hoy** de la integración.

El arco del diseño circular y la barra del plan del día muestran cuánto de esa meta comió tu mascota. Si come más de lo programado, por ejemplo porque la alimentaste a mano, el arco queda completo y el texto pasa del 100 %. Si no hay meta, como cuando la alimentación automática está apagada, el arco muestra el progreso del programa.

Cuando sobra alto, como en un popup en el teléfono, el diseño circular se ordena como el more-info de climate de Home Assistant: la próxima comida arriba, el arco al centro, y las porciones y el botón para alimentar en una fila abajo. Si el popup ya tiene título, oculta el nombre del comedero con `show_name: false`.

Para usar una meta propia, elige en `goal_entity` cualquier sensor o número en gramos. Para que el arco muestre siempre el programa, usa `dial_value: progress`.

```yaml
type: custom:xiaomi-pet-feeder-card
layout: dial
device: 0123456789abcdef0123456789abcdef
goal_entity: input_number.meta_de_luna
```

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
| `goal` | `sensor`, `number`, `input_number` | Meta de comida de hoy, en gramos |
| `progress` | `sensor`, `number`, `input_number` | Progreso del programa, de 0 a 100 |
| `next` | `calendar`, `sensor` (fecha y hora) | Próxima comida |
| `log` | `sensor` | El registro de alimentación de esta integración, para el gráfico y el registro del día. Sin él, el gráfico usa el historial de `eaten` |
| `plan` | `sensor` | **Comidas restantes hoy** de esta integración, para el registro del día |
| `portions` | `number`, `input_number` | Porciones a dispensar |
| `feed` | `button`, `input_button`, `script`, `scene` | Lo que ejecuta el botón para alimentar |
| `problems` | `binary_sensor` (lista) | Alertas que se muestran mientras están activas |

El botón solo ejecuta `feed`. La cantidad queda en `portions`, y es ese botón o script el que tiene que usarla, como hace el botón de esta integración.

## Opciones

| Opción | Valores | Por defecto |
|---|---|---|
| `layout` | `tile`, `overview`, `dial`, `graph`, `day` | `tile` |
| `device` | ID de un comedero | |
| `entities` | Ver más arriba | |
| `goal_entity` | Con `device`, otra meta de comida en gramos | La comida programada para hoy |
| `dial_value` | `goal`, `progress`: lo que mide el arco del diseño circular | `goal` |
| `name` | Un texto, o las partes que acepta la card tile | El nombre del dispositivo |
| `icon` | Cualquier icono. Las alertas y la dispensación muestran el suyo | El cuenco |
| `color` | Un color del tema (`teal`) o un color CSS | `primary` |
| `appearance` | `card`, o `plain` para quitar el marco y el fondo, como un more-info | `card` |
| `portions_control` | `buttons`, `select`, `slider` | `select` en el resumen, `buttons` en el resto |
| `action_name` | Texto del botón para alimentar | Alimentar |
| `show_…` | `true` o `false`, ver más abajo | |
| `tap_action`, `hold_action`, `double_tap_action` | [Acciones](https://www.home-assistant.io/dashboards/actions/) | More-info al tocar |
| `icon_tap_action`, `icon_hold_action`, `icon_double_tap_action` | Acciones del icono, en la tile, el resumen y el plan del día | More-info al tocar |

Si están `device` y `entities` a la vez, la card usa `device`.

### Mostrar y ocultar elementos

En el editor, márcalos o desmárcalos en **Contenido → Elementos visibles**. En YAML, cada uno es una opción:

| Opción | tile | overview | dial | graph | day |
|---|:-:|:-:|:-:|:-:|:-:|
| `show_icon` | sí | sí | – | sí | sí |
| `show_name` | sí | sí | sí | sí | sí |
| `show_state` | sí | sí | sí | sí | sí |
| `show_bowl` | sí | sí | sí | sí | sí |
| `show_eaten` | sí | sí | sí | sí | sí |
| `show_goal` | no | sí | sí | no | sí |
| `show_progress` | no | sí | sí | no | sí |
| `show_next` | no | sí | sí | sí | sí |
| `show_graph` | – | – | – | sí | – |
| `show_plan` | – | no | no | no | sí |
| `show_meals` | – | no | no | no | sí |
| `show_portions` | sí | sí | sí | sí | sí |
| `show_feed` | sí | sí | sí | sí | sí |

`show_plan` y `show_meals` forman el registro de alimentación de hoy, como el de la app de Xiaomi: `show_plan` muestra las comidas programadas y dispensadas, y `show_meals` lo que comió tu mascota. Se pueden agregar a todos los diseños menos la tile. En un popup alto, el diseño circular con el registro debajo muestra todo de un vistazo:

```yaml
type: custom:xiaomi-pet-feeder-card
layout: dial
device: 0123456789abcdef0123456789abcdef
show_plan: true
show_meals: true
```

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
| `--feeder-goal-color` | Barra de la meta en el plan del día |
| `--feeder-list-height` | Alto máximo del registro del día, cuando la card no tiene un alto fijo |
| `--feeder-warning-color`, `--feeder-error-color` | Alertas |
| `--feature-height`, `--feature-border-radius` | Control de porciones y botón para alimentar |

**Selectores**

| Selector | Qué es |
|---|---|
| `ha-card.tile`, `.overview`, `.dial`, `.graph`, `.day` | El diseño |
| `ha-card.tall` | A la card le sobra alto, como en un popup |
| `ha-card.alert`, `.alert.error`, `.dispensing`, `.unavailable`, `.plain` | El estado y la apariencia |
| `ha-tile-icon`, `ha-tile-info`, `ha-tile-badge`, `.icon` | Encabezado de la tile, del resumen y del plan del día |
| `.metrics`, `.metric.bowl`, `.metric.eaten`, `.metric.progress`, con `.value` y `.label` | Resumen y plan del día |
| `.goal`, `.track`, `.fill` | Barra de la meta en el plan del día |
| `ha-card.has-day`, `.entries`, `.entry` (`.pending`, `.dispensed`, `.manual`, `.failed`, `.skipped`, `.meal`), con `.time`, `.label` y `.value` | Registro del día |
| `.title`, `.current`, `.gauge`, `.info`, `.foot`, `.state-line`, `.stepper`, `.amount` | Circular |
| `.header`, `.reading`, `.chart`, `.bar`, `.axis`, `.row`, `.row.alert` | Gráfico |
| `.controls`, `.portions`, `.feed` | Porciones y botón para alimentar |
