import type {
  ComponentAvailability,
  LineLocalNameAvailability,
  LineName,
} from "@rangex/editor/line-handler";
import type { Accessor } from "solid-js";

export interface ReactiveLineHandlerPort {
  lineName: Accessor<LineName | null>;
  componentAvailability: Accessor<ComponentAvailability>;
  lineLocalNameAvailability: Accessor<LineLocalNameAvailability>;
  canRemove: Accessor<boolean>;
  canDuplicate: Accessor<boolean>;
  canUnwrap: Accessor<boolean>;
}
