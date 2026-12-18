import type { RangeXEditor } from "@rangex/editor";
import type { CodeBlockPublicHandle } from "@rangex/editor/code-block";

import type { CodeBlockUIOptions } from "#context";

export interface CodeBlockQuickActionsProps {
  editor: RangeXEditor;
  handle: CodeBlockPublicHandle;
  options: CodeBlockUIOptions;
}
