import { getLineBlockComponent } from "../../_Utilities";
import { createImage } from "../CreateImage";
import { getImageParts } from "../GetImageParts";
import type { InsertImageParams, InsertImageResult } from "./InsertImage-types";

/*
 * Inserts an image with the given attributes and file id at the selection, in place of an empty ContentLine, and
 * returns its parts. The attributes must be valid (see validateImagePlacement).
 */
export const insertImage = ({
  blockComponentPlacement,
  attrs,
  fileId,
}: InsertImageParams): InsertImageResult => {
  const imageLine = createImage({ attrs, fileId });
  const blockComponent = getLineBlockComponent({ blockComponentLine: imageLine });

  blockComponentPlacement.insertBySelection({
    lines: [imageLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const imageParts = getImageParts({ blockComponent });

  return imageParts;
};
