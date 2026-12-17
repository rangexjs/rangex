import type { RangeXEditor } from "@rangex/editor";

import type { TableContextMenuUIOptions } from "#context";

export interface RegisterTableElementsParams {
  editor: RangeXEditor;
  contextMenuOptions: TableContextMenuUIOptions;
}
