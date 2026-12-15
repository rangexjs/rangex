import type { CodeBlockTheme } from "@rangex/editor/code-block";
import type { Accessor } from "solid-js";

export interface ReactiveCodeBlockHandle {
  language: Accessor<string | null>;
  theme: Accessor<CodeBlockTheme | null>;
  isQuickActionsOpen: Accessor<boolean>;
}
