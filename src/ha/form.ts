/** The parts of `ha-form`'s schema that the editor uses. */
export interface FormSchema {
  name: string;
  type?: "expandable" | "grid" | "optional_actions" | "divider";
  selector?: Record<string, unknown>;
  schema?: readonly FormSchema[];
  context?: Record<string, string>;
  flatten?: boolean;
  expanded?: boolean;
  required?: boolean;
  iconPath?: string;
}
