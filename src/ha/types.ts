/**
 * The subset of Home Assistant's frontend types that the card uses.
 * Mirrors `src/types.ts` and `src/panels/lovelace/types.ts` of the frontend.
 */
import type { HassEntity } from "home-assistant-js-websocket";

export type { HassEntity };

export interface EntityRegistryDisplayEntry {
  entity_id: string;
  device_id?: string | null;
  platform?: string;
  translation_key?: string;
  icon?: string;
}

export interface DeviceRegistryEntry {
  id: string;
  name: string | null;
  name_by_user: string | null;
}

export type EntityNameItem =
  | { type: "entity" | "device" | "parent_device" | "area" | "floor" }
  | { type: "text"; text: string };

export type EntityName = string | EntityNameItem | EntityNameItem[];

export interface FrontendLocale {
  language: string;
  time_format: "language" | "system" | "12" | "24";
  time_zone: "local" | "server";
  [key: string]: unknown;
}

export interface ValuePart {
  type: "value" | "literal" | "unit";
  value: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  entities: Record<string, EntityRegistryDisplayEntry | undefined>;
  devices: Record<string, DeviceRegistryEntry | undefined>;
  language: string;
  locale: FrontendLocale;
  config: { state: string; time_zone: string };
  themes: unknown;
  localize(key: string, values?: Record<string, unknown>): string;
  callWS<T>(msg: { type: string; [key: string]: unknown }): Promise<T>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: { entity_id: string },
  ): Promise<unknown>;
  formatEntityStateToParts(stateObj: HassEntity, state?: string): ValuePart[];
  formatEntityState(stateObj: HassEntity, state?: string): string;
  formatEntityName(stateObj: HassEntity, name?: EntityName): string;
}

export interface ActionConfig {
  action: string;
  [key: string]: unknown;
}

export interface LovelaceCardConfig {
  type: string;
  grid_options?: { columns?: number | "full"; rows?: number | "auto" };
  [key: string]: unknown;
}

export interface LovelaceGridOptions {
  columns?: number | "full";
  rows?: number | "auto";
  min_columns?: number;
  max_columns?: number;
  min_rows?: number;
  max_rows?: number;
}

export interface LovelaceCard extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: LovelaceCardConfig): void;
  getCardSize(): number;
  getGridOptions(): LovelaceGridOptions;
}

export interface CustomCardSuggestion {
  label?: string;
  config: LovelaceCardConfig;
}

export interface CustomCardEntry {
  type: string;
  name: string;
  description?: string;
  preview?: boolean;
  documentationURL?: string;
  getEntitySuggestion?: (
    hass: HomeAssistant,
    entityId: string,
  ) => CustomCardSuggestion | CustomCardSuggestion[] | null;
}

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
    loadCardHelpers?: () => Promise<unknown>;
  }
}
