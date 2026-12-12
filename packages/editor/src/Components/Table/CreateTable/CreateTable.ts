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
 * Builds a table block component with the given row/column counts, by the tableDefinition. It starts in the "full"
 * WidthMode, filling its container.
 */
export const createTable = ({ rows, cols }: CreateTableParams): CreateTableResult => {
  const table = createEngineTable({
    ...tableDefinition.table,
    rows,
    cols,
    // TODO: the table's quick actions and widthMode are temporarily disabled; fix comes later.
    // widthMode: "full",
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
