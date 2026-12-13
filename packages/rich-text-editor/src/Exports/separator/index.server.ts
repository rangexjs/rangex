import type { Separator as SeparatorExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const Separator: typeof SeparatorExtension = createServerExtension;
export type { SeparatorSchema } from "@rangex/editor/separator";
export { createSeparatorSchema } from "@rangex/editor/separator";
