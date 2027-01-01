import { TodoList } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";

import { type ComponentDropdownOption, lineLabels } from "../../_Utilities";

/*
 * Creates the CheckboxList option of the toolbar's component dropdown.
 */
export const createCheckboxListOption = () => {
  const editor = useEditorContext();
  const { todoList } = editor;

  if (!todoList) {
    throw new Error("TodoList can't be undefined.");
  }

  const $todoList = TodoList(todoList);

  const disabled = createMemo(() => !($todoList.selectionActive() || $todoList.canWrap()));

  const option = createMemo<ComponentDropdownOption>(() => ({
    icon: "ListChecks",
    text: lineLabels["todo-list"],
    checked: $todoList.selectionActive(),
    disabled: disabled(),
    onClick: () => {
      if ($todoList.selectionActive()) {
        todoList.unwrap();
        return;
      }

      todoList.wrap();
    },
  }));

  return option;
};
