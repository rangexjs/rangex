import type { EditorNode } from "@rangex/core";

import type { CanPlaceOptions } from "../BlockComponentPlacement-types";

export interface CanInsertBlockLinesParams extends CanPlaceOptions {
  fromNode: EditorNode;
}

export type CanInsertBlockLinesResult = boolean;
