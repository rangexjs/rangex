import { getSourceComponentParts } from "../../_Utilities";
import type { GetImagePartsParams, GetImagePartsResult } from "./GetImageParts-types";

/*
 * Returns the Image's parts (see getSourceComponentParts), its source element named `img`, as in its attributes' shape.
 */
export const getImageParts = ({ blockComponent }: GetImagePartsParams): GetImagePartsResult => {
  const { line, block, figure, sourceElement } = getSourceComponentParts({
    blockComponent,
    localName: "img",
  });

  return { line, block, figure, img: sourceElement };
};
