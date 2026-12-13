import { componentsName } from "#constants";
import { createAnchoredOverlayController, createBlockComponentPlacement } from "#engine-links";
import { addERClass } from "#utilities";

import {
  handleComponentUnwrap,
  // handleQuickActionsAppearance,
  handleSelectionComponent,
} from "../_Utilities";
import type { ConfigureTableParams } from "./ConfigureTable-types";
import { handleTableContextMenuButtonsInteraction } from "./HandleTableContextMenuButtonsInteraction";
import { handleTableContextMenuButtonsState } from "./HandleTableContextMenuButtonsState";
import { handleTableContextMenuVisibility } from "./HandleTableContextMenuVisibility";
import { handleTableEdgeHandles } from "./HandleTableEdgeHandles";
import { handleTableGrips } from "./HandleTableGrips";
import { handleTableInsertion } from "./HandleTableInsertion";
import { handleTablePlacementState } from "./HandleTablePlacementState";
import { handleTableWidthMode } from "./HandleTableWidthMode";

/*
 * Wires up all table feature handlers and returns their combined cleanup.
 */
export const configureTable = ({
  componentsStore,
  configPort,
  editorAPI,
}: ConfigureTableParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  addERClass(configPort.contextMenuEl, "table-context-menu");

  const anchorController = createAnchoredOverlayController({
    element: configPort.contextMenuEl,
    options: {
      lightDismiss: false,
      closeOnEscape: false,
      onToggle: (open) => configPort.setContextMenu({ open }),
    },
  });

  const selectionComponentCleanup = handleSelectionComponent({
    port: configPort,
    editorAPI,
    componentName: componentsName.table,
  });

  const placementStateCleanup = handleTablePlacementState({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  const unwrapCleanup = handleComponentUnwrap({
    port: configPort,
    editorAPI,
    getComponent: () => configPort.currentComponent,
  });

  const contextMenuVisibilityCleanup = handleTableContextMenuVisibility({
    editorAPI,
    anchorController,
  });

  const contextMenuStateCleanup = handleTableContextMenuButtonsState({
    configPort,
    editorAPI,
  });

  const contextMenuInteractionCleanup = handleTableContextMenuButtonsInteraction({
    configPort,
    editorAPI,
  });

  const tableInsertionCleanup = handleTableInsertion({
    configPort,
    editorAPI,
    blockComponentPlacement,
  });

  // TODO: the table's quick actions and widthMode are temporarily disabled; fix comes later.
  // const quickActionsCleanup = handleQuickActionsAppearance({
  //   port: configPort,
  //   quickActionsPort: configPort.quickActions,
  //   editorAPI,
  //   componentName: componentsName.table,
  //   anchorStyle: {
  //     bottom: "calc(anchor(top) + 4px)",
  //     "justify-self": "anchor-center",
  //   },
  // });

  const widthModeCleanup = handleTableWidthMode({
    configPort,
    editorAPI,
  });

  const edgeHandlesCleanup = handleTableEdgeHandles({
    configPort,
    editorAPI,
  });

  const gripsCleanup = handleTableGrips({
    configPort,
    editorAPI,
  });

  return () => {
    selectionComponentCleanup();
    placementStateCleanup();
    unwrapCleanup();
    contextMenuVisibilityCleanup();
    contextMenuStateCleanup();
    contextMenuInteractionCleanup();
    tableInsertionCleanup();
    // quickActionsCleanup();
    widthModeCleanup();
    edgeHandlesCleanup();
    gripsCleanup();
    anchorController.cleanup();
  };
};
