/**
 * The layouts of the card. To add one: its name in `LAYOUTS` and its elements
 * in `config.ts`, its file here, and its texts in `localize`.
 */
import type { Layout } from "../config";
import { day } from "./day";
import { dial } from "./dial";
import { graph } from "./graph";
import { overview } from "./overview";
import { tile } from "./tile";
import type { LayoutDefinition } from "./types";

export const LAYOUT: Record<Layout, LayoutDefinition> = {
  tile,
  overview,
  dial,
  graph,
  day,
};
