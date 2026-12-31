import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type { OnStartCellSelectionCallbackFn } from "../../TableAdapter-types";
import type {
  CreateTableCellSelectionPortParams,
  CreateTableCellSelectionPortResult,
  TableCellSelectionConfigPort,
  TableCellSelectionPublicPort,
} from "./CreateTableCellSelectionPort-types";

/*
 * Holds one table's cell selection mode for its handle, in which every TableCell can be tapped to select up to it:
 * whether the mode is active, bound by the configure phase, the command that starts it, and the elements, created in the
 * registry with the handle's public side as context.
 */
export const createTableCellSelectionPort = ({
  scheduler,
  cellSelectRegistry,
  defaultOptions,
  getContext,
}: CreateTableCellSelectionPortParams): CreateTableCellSelectionPortResult => {
  // States
  const cellSelectionActiveState = createDerivedState({ initialState: false, scheduler });

  const cellSelectionActive = createReadableState({ state: cellSelectionActiveState });

  // CommandListeners
  const startCellSelectionEmitter = createEmitter<OnStartCellSelectionCallbackFn>();

  const configPort: TableCellSelectionConfigPort = {
    getCellSelectOptions() {
      const options = cellSelectRegistry.options;
      const cellSelectOptions = {
        getAnchorStyle: options?.getAnchorStyle ?? defaultOptions.getAnchorStyle,
      };

      return cellSelectOptions;
    },

    bindCellSelectionActive(params) {
      const unbind = cellSelectionActiveState.bind(params);

      return unbind;
    },

    onStartCellSelection(callback) {
      const unsubscribe = startCellSelectionEmitter.subscribe(callback);

      return unsubscribe;
    },

    createCellSelectElement(params) {
      const context = getContext(params);

      const element = cellSelectRegistry.create(context);

      return element;
    },

    removeCellSelectElement(element) {
      cellSelectRegistry.remove(element);
    },
  };

  const publicPort: TableCellSelectionPublicPort = {
    get cellSelectionActive() {
      return cellSelectionActive;
    },

    startCellSelection() {
      startCellSelectionEmitter.emit();
    },
  };

  return { configPort, publicPort };
};
