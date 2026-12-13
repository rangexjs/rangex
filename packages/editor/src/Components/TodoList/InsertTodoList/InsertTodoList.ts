import { getLineBlockComponent } from "../../_Utilities";
import { createTodoList } from "../CreateTodoList";
import { getTodoListParts } from "../GetTodoListParts";
import type { InsertTodoListParams, InsertTodoListResult } from "./InsertTodoList-types";

/*
 * Inserts a todo list holding an empty item at the selection, in place of an empty ContentLine, and returns its parts.
 */
export const insertTodoList = ({
  blockComponentPlacement,
}: InsertTodoListParams): InsertTodoListResult => {
  const todoListLine = createTodoList({});
  const blockComponent = getLineBlockComponent({ blockComponentLine: todoListLine });

  blockComponentPlacement.insertBySelection({
    lines: [todoListLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const todoListParts = getTodoListParts({ blockComponent });

  return todoListParts;
};
