import type { ListLocalName } from "@rangex/editor/list";
import type { Accessor } from "solid-js";

export interface ReactiveListPort {
  canInsert: Accessor<boolean>;
  canWrap: Accessor<boolean>;
  selectionActive: Accessor<boolean>;
  localName: Accessor<ListLocalName | null>;
}
