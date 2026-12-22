import type { EditorNode } from "@rangex/core";

import type { CanPlaceOption } from "../BlockComponentPlacement-types";

export interface CanInsertBlockLinesParams extends CanPlaceOption {
  fromNode: EditorNode;
}

export type CanInsertBlockLinesResult = boolean;
