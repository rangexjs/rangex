import type { RangeXEditor } from "@rangex/editor";

import type { ToolbarGroup, ToolbarRow } from "#toolbar";

export interface GetVisibleGroupParams {
  group: ToolbarGroup;
  editor: RangeXEditor;
}

export interface GetVisibleRowParams {
  row: ToolbarRow;
  editor: RangeXEditor;
}

export interface GetVisibleRowsParams {
  rows: ToolbarRow[];
  editor: RangeXEditor;
}
