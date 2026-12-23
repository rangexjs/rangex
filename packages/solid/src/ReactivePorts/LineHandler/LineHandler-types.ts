import type { LineLocalNameAvailability, TurnIntoAvailability } from "@rangex/editor/line-handler";
import type { Accessor } from "solid-js";

export interface ReactiveLineHandlerPort {
  turnIntoAvailability: Accessor<TurnIntoAvailability>;
  lineLocalNameAvailability: Accessor<LineLocalNameAvailability>;
  canRemove: Accessor<boolean>;
  canDuplicate: Accessor<boolean>;
  canUnwrap: Accessor<boolean>;
}
