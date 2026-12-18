import { componentsName } from "#constants";

import type { HandleTodoListPlacementStateParams } from "./HandleTodoListPlacementState-types";

/*
 * Binds the todo list's insert/wrap availability to the current selection and the editor content. Returns a cleanup
 * function.
 */
export const handleTodoListPlacementState = ({
  configPort,
  editorStore,
  blockComponentPlacement,
}: HandleTodoListPlacementStateParams) => {
  const canInsertCleanup = configPort.bindCanInsert({
    compute: () => {
      const canInsert = blockComponentPlacement.canInsertBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.todoList],
      });

      return canInsert;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  const canWrapCleanup = configPort.bindCanWrap({
    compute: () => {
      const canWrap = blockComponentPlacement.canWrapBySelection({
        scope: "nearest-multi-line",
        allowedComponents: [componentsName.todoList],
      });

      return canWrap;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    canInsertCleanup();
    canWrapCleanup();
  };
};
