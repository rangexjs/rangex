import type { Accessor } from "solid-js";

export interface ReactiveMentionHandle {
  userId: Accessor<string>;
  displayText: Accessor<string>;
  quickActionsOpen: Accessor<boolean>;
}
