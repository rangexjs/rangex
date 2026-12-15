import type { Accessor } from "solid-js";

export interface ReactiveCodeBlockPort {
  canInsert: Accessor<boolean>;
  canWrap: Accessor<boolean>;
  isSelectionActive: Accessor<boolean>;
}
