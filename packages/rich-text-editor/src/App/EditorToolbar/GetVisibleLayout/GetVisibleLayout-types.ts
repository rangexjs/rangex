import type { RangeXEditor } from "@rangex/editor";

import type { ToolbarGroup, ToolbarLayout, ToolbarRow } from "#toolbar";

export interface GetVisibleGroupParams {
  group: ToolbarGroup;
  editor: RangeXEditor;
}

export interface GetVisibleRowParams {
  row: ToolbarRow;
  editor: RangeXEditor;
}

export interface GetVisibleLayoutParams {
  layout: ToolbarLayout;
  editor: RangeXEditor;
}
