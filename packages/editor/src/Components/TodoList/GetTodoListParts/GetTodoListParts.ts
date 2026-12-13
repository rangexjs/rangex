import { blockComponentLineRole, listRole } from "@rangex/core";

import type { GetTodoListPartsParams, GetTodoListPartsResult } from "./GetTodoListParts-types";

/*
 * Returns the todo list's parts: its line, the BlockComponentLine it's in, its block, the BlockComponent itself, and its
 * list, the List of its items that must be its first child.
 */
export const getTodoListParts = ({
  blockComponent,
}: GetTodoListPartsParams): GetTodoListPartsResult => {
  const line = blockComponent.$$parentElement;

  if (line?.$$editorRole !== blockComponentLineRole) {
    throw new Error("TodoList must be in a BlockComponentLine.");
  }

  const [list] = blockComponent.$$childNodes;

  if (list?.$$editorRole !== listRole) {
    throw new Error("TodoList's first child must be the List.");
  }

  return {
    line,
    block: blockComponent,
    list,
  };
};
