import { blockComponentRole, blockComponentRoleSelector } from "@rangex/core";

import type {
  GetLineBlockComponentParams,
  GetLineBlockComponentResult,
} from "./GetLineBlockComponent-types";

/*
 * Returns the BlockComponent the given BlockComponentLine holds, throwing if it holds none.
 */
export const getLineBlockComponent = ({
  blockComponentLine,
}: GetLineBlockComponentParams): GetLineBlockComponentResult => {
  const blockComponent = blockComponentLine.$$querySelector(blockComponentRoleSelector);

  if (blockComponent?.$$editorRole !== blockComponentRole) {
    throw new Error("BlockComponentLine must hold a BlockComponent.");
  }

  return blockComponent;
};
