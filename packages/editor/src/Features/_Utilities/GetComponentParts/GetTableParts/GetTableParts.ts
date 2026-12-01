import { tableRole } from "@rangex/core";

import type { GetTablePartsParams, GetTablePartsResult } from "./GetTableParts-types";

/*
 * Returns the table component's parts: the BlockComponent itself, and the engine's Table that must be its only child.
 */
export const getTableParts = ({ blockComponent }: GetTablePartsParams): GetTablePartsResult => {
  const [table] = blockComponent.$$childNodes;

  if (table?.$$editorRole !== tableRole) {
    throw new Error("Table component's first child must be the Table.");
  }

  return {
    block: blockComponent,
    table,
  };
};
