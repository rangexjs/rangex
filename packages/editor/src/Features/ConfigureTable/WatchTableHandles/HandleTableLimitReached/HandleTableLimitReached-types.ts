import type { BlockComponent } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";
import type { TableLimits } from "#components/Table";
import type { EditorStore } from "#editor-store";

export interface HandleTableLimitReachedParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorStore: EditorStore;
  limits: TableLimits;
}
