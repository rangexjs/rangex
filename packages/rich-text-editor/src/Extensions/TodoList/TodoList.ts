import { TodoList as TodoListFactory, type TodoListSettings } from "@rangex/editor/todo-list";

import type { Extension } from "../_Utilities";

export const TodoList = (settings: TodoListSettings): Extension => {
  return {
    createAdapter: () => TodoListFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
