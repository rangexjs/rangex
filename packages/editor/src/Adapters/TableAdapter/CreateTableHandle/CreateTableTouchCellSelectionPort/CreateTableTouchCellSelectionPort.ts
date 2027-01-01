import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type { OnStartTouchCellSelectionCallbackFn } from "../../TableAdapter-types";
import type {
  CreateTableTouchCellSelectionPortParams,
  CreateTableTouchCellSelectionPortResult,
  TableTouchCellSelectionConfigPort,
  TableTouchCellSelectionPublicPort,
} from "./CreateTableTouchCellSelectionPort-types";

/*
 * Holds one table's touch cell selection mode for its handle, in which every TableCell can be tapped to select up to it:
 * whether the mode is active, bound by the configure phase, the command that starts it, and the elements, created in the
 * registry with the handle's public side as context.
 */
export const createTableTouchCellSelectionPort = ({
  scheduler,
  touchCellSelectRegistry,
  defaultOptions,
  getContext,
}: CreateTableTouchCellSelectionPortParams): CreateTableTouchCellSelectionPortResult => {
  // States
  const touchCellSelectionActiveState = createDerivedState({ initialState: false, scheduler });

  const touchCellSelectionActive = createReadableState({ state: touchCellSelectionActiveState });

  // CommandListeners
  const startTouchCellSelectionEmitter = createEmitter<OnStartTouchCellSelectionCallbackFn>();

  const configPort: TableTouchCellSelectionConfigPort = {
    getTouchCellSelectOptions() {
      const options = touchCellSelectRegistry.options;
      const touchCellSelectOptions = {
        getAnchorStyle: options?.getAnchorStyle ?? defaultOptions.getAnchorStyle,
      };

      return touchCellSelectOptions;
    },

    bindTouchCellSelectionActive(params) {
      const unbind = touchCellSelectionActiveState.bind(params);

      return unbind;
    },

    onStartTouchCellSelection(callback) {
      const unsubscribe = startTouchCellSelectionEmitter.subscribe(callback);

      return unsubscribe;
    },

    createTouchCellSelectElement(params) {
      const context = getContext(params);

      const element = touchCellSelectRegistry.create(context);

      return element;
    },

    removeTouchCellSelectElement(element) {
      touchCellSelectRegistry.remove(element);
    },
  };

  const publicPort: TableTouchCellSelectionPublicPort = {
    get touchCellSelectionActive() {
      return touchCellSelectionActive;
    },

    startTouchCellSelection() {
      startTouchCellSelectionEmitter.emit();
    },
  };

  return { configPort, publicPort };
};
