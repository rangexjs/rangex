import type { Video as VideoExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const Video: typeof VideoExtension = createServerExtension;
export type { CreateVideoSchemaParams, VideoSchema } from "@rangex/editor/video";
export { createVideoSchema } from "@rangex/editor/video";
