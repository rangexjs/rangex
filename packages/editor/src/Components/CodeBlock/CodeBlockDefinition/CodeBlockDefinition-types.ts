import type { CreateListParams } from "@rangex/core";

import type { BlockComponentDefinition, NestedEditableDefinition } from "../../_Utilities";

export interface CodeBlockDefinition {
  blockComponent: BlockComponentDefinition;
  list: Pick<CreateListParams, "localName" | "lineType" | "editState">;
  lineNestedEditable: NestedEditableDefinition;
}
