import { tableRole } from "@rangex/core";

import type { GetComponentTableParams } from "./GetComponentTable-types";

/*
 * Returns the table component's Table, its first child.
 */
export const getComponentTable = ({ component }: GetComponentTableParams) => {
  const [table] = component.$$childNodes;

  if (table?.$$editorRole !== tableRole) {
    throw new Error("Table component's first child must be the Table.");
  }

  return table;
};
