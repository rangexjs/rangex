import type { CreateListParams } from "@rangex/core";

import type { BlockComponentDefinition, NestedEditableDefinition } from "../../_Utilities";

export interface ListDefinition {
  blockComponent: BlockComponentDefinition;
  list: Pick<CreateListParams, "lineType" | "editState">;
  itemNestedEditable: NestedEditableDefinition;
}
