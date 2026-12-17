import type { TablePublicHandle } from "@rangex/editor/table";

import type { TableContextMenuUIOptions } from "#context";

export interface TableContextMenuProps {
  handle: TablePublicHandle;
  options: TableContextMenuUIOptions;
}
