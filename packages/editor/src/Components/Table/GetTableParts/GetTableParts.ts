import { blockComponentLineRole, tableRole } from "@rangex/core";

import type { GetTablePartsParams, GetTablePartsResult } from "./GetTableParts-types";

/*
 * Returns the table component's parts: its line, the BlockComponentLine it's in, its block, the BlockComponent itself,
 * and the engine's Table that must be its only child.
 */
export const getTableParts = ({ blockComponent }: GetTablePartsParams): GetTablePartsResult => {
  const line = blockComponent.$$parentElement;

  if (line?.$$editorRole !== blockComponentLineRole) {
    throw new Error("Table component must be in a BlockComponentLine.");
  }

  const [table] = blockComponent.$$childNodes;

  if (table?.$$editorRole !== tableRole) {
    throw new Error("Table component's first child must be the Table.");
  }

  return {
    line,
    block: blockComponent,
    table,
  };
};
