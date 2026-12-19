import type { TableCell } from "@rangex/core";

import { getTableParts } from "#components/Table";
import { createAnchoredOverlayController } from "#engine-links";
import { addERClass, createEmitter } from "#utilities";

import type {
  HandleTableContextMenuAppearanceParams,
  HandleTableContextMenuAppearanceResult,
} from "./HandleTableContextMenuAppearance-types";

/*
 * Creates one table's context menu element and the overlay that shows it at the right of a TableCell. Binds the
 * handle's contextMenuOpen to it, and notifies the handle when the open menu moves to another TableCell. Returns
 * show/hide and a cleanup function that hides and removes the element.
 */
export const handleTableContextMenuAppearance = ({
  configHandle,
}: HandleTableContextMenuAppearanceParams): HandleTableContextMenuAppearanceResult => {
  const contextMenuElement = configHandle.createContextMenuElement();

  addERClass(contextMenuElement, "table-context-menu");

  const contextMenuToggleEmitter = createEmitter<() => void>();

  const contextMenuController = createAnchoredOverlayController({
    element: contextMenuElement,
    options: {
      lightDismiss: false,
      closeOnEscape: false,
      onToggle: () => {
        contextMenuToggleEmitter.emit();
      },
    },
  });

  const contextMenuOpenCleanup = configHandle.bindContextMenuOpen({
    compute: () => contextMenuController.isOpen,
    sources: [contextMenuToggleEmitter],
  });

  let currentTableCell: TableCell | null = null;

  const contextMenuAppearance: HandleTableContextMenuAppearanceResult = {
    show(tableCell) {
      const isMove = contextMenuController.isOpen && currentTableCell !== tableCell;

      currentTableCell = tableCell;

      const { block, table } = getTableParts({ blockComponent: configHandle.component });
      const { getAnchorStyle } = configHandle.getContextMenuOptions();

      contextMenuController.show({ block, table, tableCell }, (anchorNames) => {
        const style = getAnchorStyle(anchorNames);

        return { ...style, position: "absolute" };
      });

      if (isMove) {
        configHandle.notifyContextMenuMove();
      }
    },

    hide() {
      currentTableCell = null;
      contextMenuController.hide({});
    },

    cleanup() {
      contextMenuController.hide({});
      contextMenuController.cleanup();
      contextMenuOpenCleanup();
      configHandle.removeContextMenuElement();
    },
  };

  return contextMenuAppearance;
};
