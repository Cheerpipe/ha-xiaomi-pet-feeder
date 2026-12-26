import type { TranslationKey } from "./en";
import { pt } from "./pt";

/** Only what differs from European Portuguese. */
export const ptBR: Record<TranslationKey, string> = {
  ...pt,
  "card.name": "Alimentador",
  "card.description":
    "Comida na tigela, comida consumida hoje e um botão para alimentar seu pet.",
  "card.progress": "{value} da programação",
  "card.no_records": "Sem registros hoje",
  "card.no_feeder": "Escolha um alimentador ou suas entidades",
  "card.device_not_found": "Este alimentador não existe mais",
  "label.progress": "Programação",
  "label.state": "Status",
  "day.skipped": "Pulada hoje",
  "day.food_stuck": "Comida presa",
  "editor.source.device": "Alimentador",
  "editor.device": "Alimentador",
  "editor.entities.status": "Status",
  "editor.entities.eaten": "Comida consumida hoje",
  "editor.entities.progress": "Progresso da programação",
  "editor.entities.log": "Registro de alimentação",
  "editor.entities.log_helper":
    "Opcional, para o gráfico. Sem ele, o gráfico usa o histórico da comida consumida hoje",
  "editor.layout": "Layout",
  "editor.layout.tile": "Bloco",
  "editor.element.state": "Status e alertas",
  "editor.element.eaten": "Comida consumida hoje",
  "editor.element.progress": "Progresso da programação",
  "editor.element.meals": "O que seu pet comeu",
  "editor.goal_entity_helper": "Por padrão, a comida programada para hoje",
  "editor.dial_value.progress": "Programação",
  "editor.controls": "Controles",
  "editor.portions_control": "Controle das porções",
  "editor.portions_control.slider": "Controle deslizante",
  "stats.card_name": "Estatísticas do alimentador",
  "stats.card_description":
    "O que seu animal comeu em cada dia, com a média, a meta e o estado do alimentador.",
};
