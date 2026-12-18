import { componentsName } from "#constants";

import type { HandleTodoListSelectionStateParams } from "./HandleTodoListSelectionState-types";

/*
 * Binds whether the selection is inside a todo list to the current selection and the editor content. Returns a
 * cleanup function.
 */
export const handleTodoListSelectionState = ({
  configPort,
  editorStore,
  componentLookup,
}: HandleTodoListSelectionStateParams) => {
  const selectionActiveCleanup = configPort.bindSelectionActive({
    compute: () => {
      const todoList = componentLookup.closestBySelection({
        components: [componentsName.todoList],
      });
      const selectionActive = todoList !== null;

      return selectionActive;
    },
    sources: [editorStore.selection, editorStore.structureChange],
  });

  return () => {
    selectionActiveCleanup();
  };
};
