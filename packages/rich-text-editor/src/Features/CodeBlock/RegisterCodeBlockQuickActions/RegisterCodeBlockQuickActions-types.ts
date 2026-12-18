import type { RangeXEditor } from "@rangex/editor";

import type { CodeBlockUIOptions } from "#context";

export interface RegisterCodeBlockQuickActionsParams {
  editor: RangeXEditor;
  options: CodeBlockUIOptions;
}
