import type { List as ListExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const List: typeof ListExtension = createServerExtension;
export type { ListSchema } from "@rangex/editor/list";
export { createListSchema } from "@rangex/editor/list";
