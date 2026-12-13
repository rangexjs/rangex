import { blockComponentLineRole, listRole } from "@rangex/core";

import type { GetListPartsParams, GetListPartsResult } from "./GetListParts-types";

/*
 * Returns the list's parts: its line, the BlockComponentLine it's in, its block, the BlockComponent itself, and its
 * list, the List of its items that must be its first child.
 */
export const getListParts = ({ blockComponent }: GetListPartsParams): GetListPartsResult => {
  const line = blockComponent.$$parentElement;

  if (line?.$$editorRole !== blockComponentLineRole) {
    throw new Error("List must be in a BlockComponentLine.");
  }

  const [list] = blockComponent.$$childNodes;

  if (list?.$$editorRole !== listRole) {
    throw new Error("List's first child must be the List.");
  }

  return {
    line,
    block: blockComponent,
    list,
  };
};
