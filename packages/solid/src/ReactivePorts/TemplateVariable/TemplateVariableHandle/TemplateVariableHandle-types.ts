import type { Accessor } from "solid-js";

export interface ReactiveTemplateVariableHandle {
  fieldName: Accessor<string>;
  displayText: Accessor<string>;
  quickActionsOpen: Accessor<boolean>;
}
