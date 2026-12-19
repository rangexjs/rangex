import {
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createTable as createEngineTable,
} from "@rangex/core";

import { tableDefinition } from "../TableDefinition";
import { createTableStorage } from "../TableStorage";
import type { CreateTableParams, CreateTableResult } from "./CreateTable-types";

/*
 * Builds a table block component with the given row/column counts, by the tableDefinition. It starts in the "exact"
 * WidthMode, as wide as its columns.
 */
export const createTable = ({ rows, cols }: CreateTableParams): CreateTableResult => {
  const table = createEngineTable({
    ...tableDefinition.table,
    rows,
    cols,
    widthMode: "exact",
    cellNestedEditableProps: { ...tableDefinition.table.cellNestedEditableProps },
  });

  return createBlockComponentLine({
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...tableDefinition.blockComponent,
      customStorage: createTableStorage(),
      childNodes: [table],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });
};
