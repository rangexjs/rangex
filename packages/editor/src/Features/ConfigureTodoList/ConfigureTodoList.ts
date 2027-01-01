import { componentsName } from "#constants";
import { createBlockComponentPlacement, createComponentLookup } from "#engine-links";

import { handleComponentUnwrap } from "../_Utilities";
import type { ConfigureTodoListParams } from "./ConfigureTodoList-types";
import { handleTodoListCheckboxState } from "./HandleTodoListCheckboxState";
import { handleTodoListPlacement } from "./HandleTodoListPlacement";
import { handleTodoListPlacementState } from "./HandleTodoListPlacementState";
import { handleTodoListSelectionState } from "./HandleTodoListSelectionState";
import { watchTodoListHandles } from "./WatchTodoListHandles";

/*
 * Wires up the todo list: toolbar button state, insert/wrap placement, unwrap, checkbox state syncing and a handle per
 * todo list. Returns a cleanup function.
 */
export const configureTodoList = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureTodoListParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const componentLookup = createComponentLookup({ editorAPI });

  const selectionStateCleanup = handleTodoListSelectionState({
    configPort,
    editorStore,
    componentLookup,
  });

  const placementStateCleanup = handleTodoListPlacementState({
    configPort,
    editorStore,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => {
      const todoList = componentLookup.closestBySelection({
        components: [componentsName.todoList],
      });

      return todoList;
    },
  });

  const placementCleanup = handleTodoListPlacement({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const checkboxStateCleanup = handleTodoListCheckboxState({ editorAPI });

  const handlesCleanup = watchTodoListHandles({ configPort, editorAPI, editorStore });

  return () => {
    selectionStateCleanup();
    placementStateCleanup();
    unwrapCleanup();
    placementCleanup();
    checkboxStateCleanup();
    handlesCleanup();
  };
};
