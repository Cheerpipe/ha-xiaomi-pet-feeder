import type { CSSResult } from "lit";
import type { Height, Space } from "../rows";
import type { View } from "../view";

/** Everything that is particular to a layout. */
export interface LayoutDefinition {
  render: (view: View) => unknown;
  /** What it needs for its content; the log of the day is added to it. */
  height: (space: Space) => Height;
  styles?: CSSResult;
  /** Its drawing in the editor, made with `preview.ts`. */
  preview: string;
}
