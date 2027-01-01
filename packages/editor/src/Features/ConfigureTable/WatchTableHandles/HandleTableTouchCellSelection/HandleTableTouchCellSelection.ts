import { getTableParts } from "#components/Table";
import { createAnchoredOverlayController } from "#engine-links";
import { addERClass, createEmitter } from "#utilities";

import { getComponentTable, getSelectionTableCell } from "../../_Utilities";
import type {
  EndTouchCellSelectionParams,
  HandleTableTapsParams,
  HandleTableTouchCellSelectionParams,
  SelectToTableCellParams,
  ShowTouchCellSelectOverlayParams,
  StartTouchCellSelectionParams,
  TouchCellSelectionInternals,
} from "./HandleTableTouchCellSelection-types";

const touchCellSelectionProperty = "--rx-table-touch-cell-selection";

/*
 * Creates the TableCell's touch cell select element and shows it on the TableCell.
 */
const showTouchCellSelectOverlay = ({
  configHandle,
  currentTableCell,
  tableCell,
}: ShowTouchCellSelectOverlayParams) => {
  const element = configHandle.createTouchCellSelectElement({
    isCurrent: tableCell === currentTableCell,
  });

  addERClass(element, "table-touch-cell-select");

  const controller = createAnchoredOverlayController({
    element,
    options: { lightDismiss: false, closeOnEscape: false },
  });

  const { block, table } = getTableParts({ blockComponent: configHandle.component });

  const { getAnchorStyle } = configHandle.getTouchCellSelectOptions();

  controller.show({ block, table, tableCell }, (anchorNames) => {
    const style = getAnchorStyle(anchorNames);

    return { ...style, position: "absolute" };
  });

  return controller;
};

const endTouchCellSelection = ({
  configHandle,
  editorAPI,
  internals,
  activeChangeEmitter,
}: EndTouchCellSelectionParams) => {
  if (!internals.mode) {
    return;
  }

  internals.mode.tableTapsCleanup();

  for (const controller of internals.mode.controllers) {
    controller.cleanup();
    configHandle.removeTouchCellSelectElement(controller.element);
  }

  internals.mode = null;

  editorAPI.host.style.removeProperty(touchCellSelectionProperty);

  activeChangeEmitter.emit();
};

/*
 * Ends the mode and selects from the current TableCell to the given one. The current TableCell itself only ends the
 * mode.
 */
const selectToTableCell = ({
  configHandle,
  component,
  editorAPI,
  internals,
  activeChangeEmitter,
  tableCell,
}: SelectToTableCellParams) => {
  if (!internals.mode) {
    throw new Error("Touch cell selection mode must be active.");
  }

  const { currentTableCell } = internals.mode;

  endTouchCellSelection({ configHandle, editorAPI, internals, activeChangeEmitter });

  if (tableCell === currentTableCell) {
    return;
  }

  const table = getComponentTable({ component });

  table.$$setTableSelection({ anchorTableCell: currentTableCell, focusTableCell: tableCell });

  if (editorAPI.getIsFocused()) {
    const selection = editorAPI.getEditorSelection();

    selection.syncToNativeSelection();
  }
};

/*
 * Selects up to the tapped TableCell. The touch cell select elements let the pointer through, so that the table can still be
 * scrolled. The events are stopped before they reach the TableCells: they would move the caret, resize the table or
 * open a link. Returns a cleanup function.
 */
const handleTableTaps = ({
  configHandle,
  component,
  editorAPI,
  internals,
  activeChangeEmitter,
}: HandleTableTapsParams) => {
  const unsubscribePointerDown = editorAPI.registerDOMEvent({
    when: ({ element }) => element === component,
    eventListener: {
      type: "pointerdown",
      listener: (event) => event.stopPropagation(),
      options: { capture: true },
    },
  });

  const unsubscribeMouseDown = editorAPI.registerDOMEvent({
    when: ({ element }) => element === component,
    eventListener: {
      type: "mousedown",
      listener(event) {
        event.preventDefault();
        event.stopPropagation();
      },
      options: { capture: true },
    },
  });

  const unsubscribeClick = editorAPI.registerDOMEvent({
    when: ({ element }) => element === component,
    eventListener: {
      type: "click",
      listener(event) {
        event.preventDefault();
        event.stopPropagation();

        const { $$tableCells } = getComponentTable({ component });

        const tableCell = $$tableCells.find((cell) => event.composedPath().includes(cell));

        if (tableCell) {
          selectToTableCell({
            configHandle,
            component,
            editorAPI,
            internals,
            activeChangeEmitter,
            tableCell,
          });
        }
      },
      options: { capture: true },
    },
  });

  return () => {
    unsubscribePointerDown();
    unsubscribeMouseDown();
    unsubscribeClick();
  };
};

/*
 * Starts the mode from the TableCell of the selection, if it's in this table: ends the table selection, if there's one,
 * and shows a touch cell select element on every TableCell.
 */
const startTouchCellSelection = ({
  configHandle,
  component,
  editorAPI,
  internals,
  activeChangeEmitter,
}: StartTouchCellSelectionParams) => {
  endTouchCellSelection({ configHandle, editorAPI, internals, activeChangeEmitter });

  const table = getComponentTable({ component });
  const { $$tableCells } = table;

  const currentTableCell = getSelectionTableCell({ editorAPI });

  if (!currentTableCell || !$$tableCells.includes(currentTableCell)) {
    return;
  }

  if (table.$$isTableSelectionActive) {
    table.$$setTableSelection({
      anchorTableCell: currentTableCell,
      focusTableCell: currentTableCell,
    });
  }

  const controllers = $$tableCells.map((tableCell) =>
    showTouchCellSelectOverlay({ configHandle, currentTableCell, tableCell }),
  );

  const tableTapsCleanup = handleTableTaps({
    configHandle,
    component,
    editorAPI,
    internals,
    activeChangeEmitter,
  });

  internals.mode = { currentTableCell, controllers, tableTapsCleanup };

  editorAPI.host.style.setProperty(touchCellSelectionProperty, "active");

  activeChangeEmitter.emit();
};

/*
 * Handles one table's touch cell selection mode, in which every TableCell has an element over it and tapping one selects up to
 * it from the TableCell the mode started from. It ends once a TableCell is tapped, on a tap or click in the RootEditable
 * outside the table, or when the content changes. Returns a cleanup function that ends it too.
 */
export const handleTableTouchCellSelection = ({
  configHandle,
  component,
  editorAPI,
  editorStore,
}: HandleTableTouchCellSelectionParams) => {
  const internals: TouchCellSelectionInternals = {
    mode: null,
  };

  const activeChangeEmitter = createEmitter<() => void>();

  const activeCleanup = configHandle.bindTouchCellSelectionActive({
    compute: () => {
      const isActive = internals.mode !== null;

      return isActive;
    },
    sources: [activeChangeEmitter],
  });

  const unsubscribeStart = configHandle.onStartTouchCellSelection(() => {
    startTouchCellSelection({ configHandle, component, editorAPI, internals, activeChangeEmitter });
  });

  const unsubscribeContentChange = editorStore.contentChange.subscribe(() => {
    endTouchCellSelection({ configHandle, editorAPI, internals, activeChangeEmitter });
  });

  const abortController = new AbortController();

  const { signal } = abortController;

  editorAPI.rootEditable.addEventListener(
    "pointerup",
    (event) => {
      if (!event.composedPath().includes(component)) {
        endTouchCellSelection({ configHandle, editorAPI, internals, activeChangeEmitter });
      }
    },
    { signal },
  );

  return () => {
    abortController.abort();
    unsubscribeContentChange();
    unsubscribeStart();
    endTouchCellSelection({ configHandle, editorAPI, internals, activeChangeEmitter });
    activeCleanup();
  };
};
