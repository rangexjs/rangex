import { TodoList as TodoListFactory, type TodoListSettings } from "@rangex/editor/todo-list";

import { toolbarButtonsName } from "#constants";
import { CheckboxListToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const TodoList = (settings: TodoListSettings): Extension => {
  return {
    createAdapter: () => TodoListFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.checkboxList]: CheckboxListToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
