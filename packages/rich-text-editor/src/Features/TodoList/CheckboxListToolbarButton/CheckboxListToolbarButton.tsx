import { ReadOnly, TodoList } from "@rangex/solid";
import { createMemo } from "solid-js";

import { useEditorContext } from "#context";
import { Icon } from "#ui";

import { ToolbarButton } from "../../_Utilities";

export const CheckboxListToolbarButton = () => {
  const editor = useEditorContext();
  const { todoList, readOnly } = editor;

  if (!todoList) {
    throw new Error("TodoList can't be undefined.");
  }

  const $todoList = TodoList(todoList);
  const $readOnly = ReadOnly(readOnly);

  const disabled = createMemo(
    () => !($todoList.selectionActive() || $todoList.canWrap()) || !!$readOnly?.isEnabled(),
  );

  const onClick = () => {
    if ($todoList.selectionActive()) {
      todoList.unwrap();
      return;
    }

    todoList.wrap();
  };

  return (
    <span>
      <ToolbarButton
        checked={$todoList.selectionActive()}
        disabled={disabled()}
        onClick={onClick}
        aria-pressed={`${$todoList.selectionActive()}`}
      >
        <Icon name="ListChecks" title="Checklist" class="size-4" />
      </ToolbarButton>
    </span>
  );
};
