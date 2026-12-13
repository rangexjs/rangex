import type { BlockComponentPlacement } from "#engine-links";
import type { FileId } from "#storage";

import type { GetVideoPartsResult } from "../GetVideoParts";
import type { VideoAttrs } from "../VideoDOMAttrs";

export interface InsertVideoParams {
  blockComponentPlacement: BlockComponentPlacement;
  attrs: VideoAttrs;
  fileId: FileId;
}

export type InsertVideoResult = GetVideoPartsResult;
