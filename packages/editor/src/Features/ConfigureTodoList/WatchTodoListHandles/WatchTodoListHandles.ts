import type { BlockComponent } from "@rangex/core";

import { getTodoListParts } from "#components/TodoList";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";

import {
  blockCornerQuickActionsAnchorStyle,
  handleLineRemove,
  handleQuickActionsAppearance,
} from "../../_Utilities";
import type {
  WatchTodoListHandlesParams,
  WatchTodoListHandlesResult,
} from "./WatchTodoListHandles-types";

/*
 * Gives every todo list in the RootEditable a handle while it's there: wires its removal and creates its quick actions
 * element, shown while the todo list or the element is hovered. All of them are removed when the todo list leaves.
 * Returns a cleanup function.
 */
export const watchTodoListHandles = ({
  configPort,
  editorAPI,
}: WatchTodoListHandlesParams): WatchTodoListHandlesResult => {
  const todoListCleanups = new Map<BlockComponent, () => void>();

  const attachTodoList = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const removeCleanup = handleLineRemove({
      port: configHandle,
      editorAPI,
      getCurrentLine: () => {
        const line = component.$$parentElement;

        return line;
      },
    });

    const quickActionsCleanup = handleQuickActionsAppearance({
      configPort: configHandle,
      component,
      editorAPI,
      getAnchors: () => {
        const parts = getTodoListParts({ blockComponent: component });

        return parts;
      },
      defaultAnchorStyle: blockCornerQuickActionsAnchorStyle,
    });

    todoListCleanups.set(component, () => {
      quickActionsCleanup();
      removeCleanup();
    });
  };

  const detachTodoList = (component: BlockComponent) => {
    const todoListCleanup = todoListCleanups.get(component);

    if (!todoListCleanup) {
      throw new Error("TodoList isn't tracked.");
    }

    todoListCleanup();
    todoListCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.todoList,
    onAttach: (component) => {
      attachTodoList(component);
    },
    onDetach: (component) => {
      detachTodoList(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
