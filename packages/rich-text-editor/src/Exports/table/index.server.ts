import type { Table as TableExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const Table: typeof TableExtension = createServerExtension;
export type { CreateTableSchemaParams, TableSchema } from "@rangex/editor/table";
export { createTableSchema } from "@rangex/editor/table";
