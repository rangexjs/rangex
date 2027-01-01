import type { RangeXEditor } from "@rangex/editor";

import type { NarrowToolbarRow, ToolbarGroup, ToolbarItem, WideToolbarRow } from "#toolbar";

export interface GetVisibleItemParams {
  item: ToolbarItem;
  editor: RangeXEditor;
}

export interface GetVisibleGroupsParams {
  groups: ToolbarGroup[];
  editor: RangeXEditor;
}

export interface GetVisibleWideRowsParams {
  rows: WideToolbarRow[];
  editor: RangeXEditor;
}

export interface GetVisibleNarrowRowParams {
  row: NarrowToolbarRow;
  editor: RangeXEditor;
}
