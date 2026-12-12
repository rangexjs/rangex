import type { BlockComponentLine } from "@rangex/core";

import type { FileId } from "#storage";

import type { VideoAttrs } from "../VideoDOMAttrs";

export interface CreateVideoParams {
  attrs: VideoAttrs;
  fileId: FileId;
}

export type CreateVideoResult = BlockComponentLine;
