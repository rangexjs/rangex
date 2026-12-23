import type { ComponentAvailability, LineLocalNameAvailability } from "@rangex/editor/line-handler";
import type { Accessor } from "solid-js";

export interface ReactiveLineHandlerPort {
  componentAvailability: Accessor<ComponentAvailability>;
  lineLocalNameAvailability: Accessor<LineLocalNameAvailability>;
  canRemove: Accessor<boolean>;
  canDuplicate: Accessor<boolean>;
  canUnwrap: Accessor<boolean>;
}
