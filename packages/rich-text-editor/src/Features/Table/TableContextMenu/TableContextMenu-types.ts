import type { RangeXEditor } from "@rangex/editor";
import type { TablePublicHandle } from "@rangex/editor/table";

import type { CreateTableMenuParams } from "../TableMenu";

export interface TableContextMenuProps {
  editor: RangeXEditor;
  handle: TablePublicHandle;
}

export interface CreateContextMenuParams extends CreateTableMenuParams {
  openedByTouch: () => boolean;
}
