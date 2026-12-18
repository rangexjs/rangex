import type { ListLocalName } from "@rangex/editor/list";
import type { Accessor } from "solid-js";

export interface ReactiveListHandle {
  localName: Accessor<ListLocalName>;
  quickActionsOpen: Accessor<boolean>;
}
