import type { Image as ImageExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const Image: typeof ImageExtension = createServerExtension;
export type { CreateImageSchemaParams, ImageSchema } from "@rangex/editor/image";
export { createImageSchema } from "@rangex/editor/image";
