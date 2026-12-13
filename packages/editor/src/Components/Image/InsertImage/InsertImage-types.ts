import type { BlockComponentPlacement } from "#engine-links";
import type { FileId } from "#storage";

import type { GetImagePartsResult } from "../GetImageParts";
import type { ImageAttrs } from "../ImageDOMAttrs";

export interface InsertImageParams {
  blockComponentPlacement: BlockComponentPlacement;
  attrs: ImageAttrs;
  fileId: FileId;
}

export type InsertImageResult = GetImagePartsResult;
