import { getLineBlockComponent } from "../../_Utilities";
import { createTodoList } from "../CreateTodoList";
import { getTodoListParts } from "../GetTodoListParts";
import type { WrapTodoListParams, WrapTodoListResult } from "./WrapTodoList-types";

/*
 * Wraps the lines of the given range into a new todo list, one item each, and returns its parts.
 */
export const wrapTodoList = ({
  blockComponentPlacement,
  fromNode,
  fromOffset,
  toNode,
  toOffset,
}: WrapTodoListParams): WrapTodoListResult => {
  const todoListLine = createTodoList({});
  const blockComponent = getLineBlockComponent({ blockComponentLine: todoListLine });

  const todoListParts = getTodoListParts({ blockComponent });

  blockComponentPlacement.wrap({
    fromNode,
    fromOffset,
    toNode,
    toOffset,
    blockComponentLine: todoListLine,
    target: todoListParts.list,
  });

  return todoListParts;
};
