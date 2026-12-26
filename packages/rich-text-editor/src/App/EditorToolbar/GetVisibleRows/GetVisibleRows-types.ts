import type { RangeXEditor } from "@rangex/editor";

import type { NarrowToolbarRow, ToolbarItem, ToolbarRow } from "#toolbar";

export interface GetVisibleItemParams {
  item: ToolbarItem;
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

export interface GetVisibleNarrowRowParams {
  row: NarrowToolbarRow;
  editor: RangeXEditor;
}
