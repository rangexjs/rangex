import type { Accessor } from "solid-js";

export interface ReactiveAccordionItemPort {
  canInsert: Accessor<boolean>;
  canWrap: Accessor<boolean>;
  isSelectionActive: Accessor<boolean>;
}
