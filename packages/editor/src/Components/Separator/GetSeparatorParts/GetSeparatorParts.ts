import { blockComponentLineRole, htmlLayoutRole } from "@rangex/core";

import type { GetSeparatorPartsParams, GetSeparatorPartsResult } from "./GetSeparatorParts-types";

/*
 * Returns the Separator's parts: its line, the BlockComponentLine it's in, its block, the BlockComponent itself, and its
 * hr, the `hr` HTMLLayout that must be its first child.
 */
export const getSeparatorParts = ({
  blockComponent,
}: GetSeparatorPartsParams): GetSeparatorPartsResult => {
  const line = blockComponent.$$parentElement;

  if (line?.$$editorRole !== blockComponentLineRole) {
    throw new Error("Separator must be in a BlockComponentLine.");
  }

  const [hr] = blockComponent.$$childNodes;

  if (!hr || hr.$$editorRole !== htmlLayoutRole || hr.$$localName !== "hr") {
    throw new Error("Separator's first child must be the hr.");
  }

  return {
    line,
    block: blockComponent,
    hr,
  };
};
