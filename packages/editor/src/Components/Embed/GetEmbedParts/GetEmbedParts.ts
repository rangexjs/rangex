import { getSourceComponentParts } from "../../_Utilities";
import type { GetEmbedPartsParams, GetEmbedPartsResult } from "./GetEmbedParts-types";

/*
 * Returns the Embed's parts (see getSourceComponentParts), its source element named `iframe`, as in its attributes' shape.
 */
export const getEmbedParts = ({ blockComponent }: GetEmbedPartsParams): GetEmbedPartsResult => {
  const { line, block, figure, sourceElement } = getSourceComponentParts({
    blockComponent,
    localName: "iframe",
  });

  return { line, block, figure, iframe: sourceElement };
};
