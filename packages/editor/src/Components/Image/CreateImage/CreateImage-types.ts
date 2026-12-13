import type { BlockComponentLine } from "@rangex/core";

import type { FileId } from "#storage";

import type { ImageAttrs } from "../ImageDOMAttrs";

export interface CreateImageParams {
  attrs: ImageAttrs;
  fileId: FileId;
}

export type CreateImageResult = BlockComponentLine;
