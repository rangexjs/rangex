import type { Accessor } from "solid-js";

export interface ReactiveReadOnlyPort {
  enabled: Accessor<boolean>;
}
