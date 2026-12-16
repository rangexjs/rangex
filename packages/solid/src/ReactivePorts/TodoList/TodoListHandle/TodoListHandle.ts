import type { TodoListPublicHandle } from "@rangex/editor/todo-list";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveTodoListHandle } from "./TodoListHandle-types";

export const TodoListHandle = (publicHandle: TodoListPublicHandle): ReactiveTodoListHandle => {
  const handle: ReactiveTodoListHandle = {
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
