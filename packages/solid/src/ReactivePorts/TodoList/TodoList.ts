import type { TodoListPublicPort } from "@rangex/editor/todo-list";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveTodoListPort } from "./TodoList-types";

export const TodoList = <T extends TodoListPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveTodoListPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveTodoListPort>;
  }

  const port: ReactiveTodoListPort = {
    canInsert: createStateAccessor(publicPort.canInsert),
    canWrap: createStateAccessor(publicPort.canWrap),
    selectionActive: createStateAccessor(publicPort.selectionActive),
  };

  return port as PreserveUndefined<T, ReactiveTodoListPort>;
};
