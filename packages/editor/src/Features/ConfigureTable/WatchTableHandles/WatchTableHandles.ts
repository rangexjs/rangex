import type { BlockComponent } from "@rangex/core";

import { getTableParts } from "#components/Table";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";

import { handleLineRemove, handleQuickActionsAppearance } from "../../_Utilities";
import { handleTableActionsInteraction } from "./HandleTableActionsInteraction";
import { handleTableActionsState } from "./HandleTableActionsState";
import { handleTableContextMenuAppearance } from "./HandleTableContextMenuAppearance";
import { handleTableContextMenuSync } from "./HandleTableContextMenuSync";
import { handleTableEdgeHandles } from "./HandleTableEdgeHandles";
import { handleTableGrips } from "./HandleTableGrips";
import { handleTableLimitReached } from "./HandleTableLimitReached";
import { handleTableTouchCellSelection } from "./HandleTableTouchCellSelection";
import { handleTableWidthMode } from "./HandleTableWidthMode";
import type {
  TrackedTable,
  WatchTableHandlesParams,
  WatchTableHandlesResult,
} from "./WatchTableHandles-types";

/*
 * Gives every table in the RootEditable a handle while it's there: binds its widthMode, limit and action states, wires
 * its commands and removal, and creates its elements: quick actions, edge handles and grips, shown while it's hovered
 * or, on touch, while it holds the selection, a context menu, shown at the TableCell of the selection while the table
 * holds it, and touch cell select elements, shown during its touch cell selection mode. All of them are removed when
 * the table leaves. Keeps the context menus in sync as the selection, the table selection or a table's shape changes:
 * only the table holding the selection shows its context menu. Returns a cleanup function.
 */
export const watchTableHandles = ({
  configPort,
  editorAPI,
  editorStore,
}: WatchTableHandlesParams): WatchTableHandlesResult => {
  const trackedTables = new Map<BlockComponent, TrackedTable>();

  const { limits, headerColumnMode } = configPort;

  const contextMenuSync = handleTableContextMenuSync({ editorAPI, editorStore, trackedTables });

  const attachTable = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const widthModeCleanup = handleTableWidthMode({
      configHandle,
      component,
      editorAPI,
      editorStore,
    });

    const limitReachedCleanup = handleTableLimitReached({
      configHandle,
      component,
      editorStore,
      limits,
    });

    const actionsStateCleanup = handleTableActionsState({
      configHandle,
      component,
      editorAPI,
      editorStore,
      limits,
      headerColumnMode,
    });

    const actionsInteractionCleanup = handleTableActionsInteraction({
      configHandle,
      component,
      editorAPI,
      limits,
      headerColumnMode,
    });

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
      editorStore,
      getAnchors: () => {
        const parts = getTableParts({ blockComponent: component });

        return parts;
      },
      suppression: {
        isSuppressed: () => configHandle.lockedGrip.get() !== null,
        subscribe: (callback) => configHandle.lockedGrip.subscribe(() => callback()),
      },
    });

    const edgeHandlesCleanup = handleTableEdgeHandles({
      configHandle,
      component,
      editorAPI,
      editorStore,
      limits,
    });

    const gripsCleanup = handleTableGrips({
      configHandle,
      component,
      editorAPI,
      editorStore,
    });

    const touchCellSelectionCleanup = handleTableTouchCellSelection({
      configHandle,
      component,
      editorAPI,
      editorStore,
    });

    const contextMenuAppearance = handleTableContextMenuAppearance({ configHandle });

    trackedTables.set(component, {
      contextMenuAppearance,
      cleanup: () => {
        contextMenuAppearance.cleanup();
        touchCellSelectionCleanup();
        gripsCleanup();
        edgeHandlesCleanup();
        quickActionsCleanup();
        removeCleanup();
        actionsInteractionCleanup();
        actionsStateCleanup();
        limitReachedCleanup();
        widthModeCleanup();
      },
    });

    contextMenuSync.sync();
  };

  const detachTable = (component: BlockComponent) => {
    const trackedTable = trackedTables.get(component);

    if (!trackedTable) {
      throw new Error("Table isn't tracked.");
    }

    trackedTable.cleanup();
    trackedTables.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.table,
    onAttach: (component) => {
      attachTable(component);
    },
    onDetach: (component) => {
      detachTable(component);
    },
  });

  return () => {
    contextMenuSync.cleanup();
    watchCleanup();
  };
};
