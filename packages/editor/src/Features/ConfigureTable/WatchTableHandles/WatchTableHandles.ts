import type { BlockComponent } from "@rangex/core";

import { componentsName } from "#constants";
import { getClosestBlockComponent, watchComponents } from "#engine-links";

import { handleLineRemove, handleQuickActionsAppearance } from "../../_Utilities";
import { getSelectionTableCell } from "../_Utilities";
import { handleTableContextMenuAppearance } from "../HandleTableContextMenuAppearance";
import { handleTableContextMenuButtonsInteraction } from "../HandleTableContextMenuButtonsInteraction";
import { handleTableContextMenuButtonsState } from "../HandleTableContextMenuButtonsState";
import { handleTableEdgeHandles } from "../HandleTableEdgeHandles";
import { handleTableGrips } from "../HandleTableGrips";
import { handleTableWidthMode } from "../HandleTableWidthMode";
import type {
  TrackedTable,
  WatchTableHandlesParams,
  WatchTableHandlesResult,
} from "./WatchTableHandles-types";

/*
 * Gives every table in the RootEditable a handle while it's there: binds its widthMode and context menu states, wires
 * its commands and removal, and creates its elements: quick actions, edge handles and grips, shown while it's hovered,
 * and a context menu, shown at the TableCell of the selection while the table holds it. All of them are removed when the
 * table leaves. Returns syncContextMenus, which shows the context menu of the table holding the selection and hides the
 * others, and a cleanup function.
 */
export const watchTableHandles = ({
  configPort,
  editorAPI,
  editorStore,
}: WatchTableHandlesParams): WatchTableHandlesResult => {
  const trackedTables = new Map<BlockComponent, TrackedTable>();

  const { limits } = configPort;

  const syncContextMenus = () => {
    const tableCell = getSelectionTableCell({ editorAPI });

    const activeComponent = tableCell
      ? getClosestBlockComponent({ fromNode: tableCell, components: [componentsName.table] })
      : null;

    for (const [component, { contextMenuAppearance }] of trackedTables) {
      if (tableCell && component === activeComponent) {
        contextMenuAppearance.show(tableCell);
        continue;
      }

      contextMenuAppearance.hide();
    }
  };

  const attachTable = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const widthModeCleanup = handleTableWidthMode({
      configHandle,
      component,
      editorAPI,
      editorStore,
    });

    const buttonsStateCleanup = handleTableContextMenuButtonsState({
      configHandle,
      component,
      editorAPI,
      editorStore,
      limits,
    });

    const buttonsInteractionCleanup = handleTableContextMenuButtonsInteraction({
      configHandle,
      component,
      editorAPI,
      limits,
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
      anchorStyle: {
        bottom: "calc(anchor(top) + 4px)",
        "justify-self": "anchor-center",
      },
    });

    const edgeHandlesCleanup = handleTableEdgeHandles({
      configHandle,
      component,
      editorAPI,
      limits,
    });

    const gripsCleanup = handleTableGrips({ configHandle, component, editorAPI });

    const contextMenuAppearance = handleTableContextMenuAppearance({ configHandle });

    trackedTables.set(component, {
      contextMenuAppearance,
      cleanup: () => {
        contextMenuAppearance.cleanup();
        gripsCleanup();
        edgeHandlesCleanup();
        quickActionsCleanup();
        removeCleanup();
        buttonsInteractionCleanup();
        buttonsStateCleanup();
        widthModeCleanup();
      },
    });

    syncContextMenus();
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

  const tableHandles: WatchTableHandlesResult = {
    syncContextMenus() {
      syncContextMenus();
    },

    cleanup() {
      watchCleanup();
    },
  };

  return tableHandles;
};
