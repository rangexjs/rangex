import type { CreateListParams } from "@rangex/core";

import type { BlockComponentDefinition, NestedEditableDefinition } from "../../_Utilities";

export interface TodoListDefinition {
  blockComponent: BlockComponentDefinition;
  list: Pick<CreateListParams, "localName" | "lineType" | "editState">;
  itemNestedEditable: NestedEditableDefinition;
}
