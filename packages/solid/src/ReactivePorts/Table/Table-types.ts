import type { Accessor } from "solid-js";

export interface ReactiveTablePort {
  canInsert: Accessor<boolean>;
  selectionActive: Accessor<boolean>;
}
