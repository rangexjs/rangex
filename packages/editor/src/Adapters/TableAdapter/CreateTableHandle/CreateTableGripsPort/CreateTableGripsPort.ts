import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type { OnGripDragStartCallbackFn } from "../../TableAdapter-types";
import type {
  CreateTableGripsPortParams,
  CreateTableGripsPortResult,
  TableGripsConfigPort,
  TableGripsPortInternals,
  TableGripsPublicPort,
} from "./CreateTableGripsPort-types";

/*
 * Holds one table's grip elements, one per axis, for its handle: creates them in the registry with the handle's public
 * side and the axis as context, removes them, exposes whether they're open and hands grip drags to the configure phase.
 */
export const createTableGripsPort = ({
  scheduler,
  gripRegistry,
  defaultOptions,
  getContext,
}: CreateTableGripsPortParams): CreateTableGripsPortResult => {
  const internals: TableGripsPortInternals = {
    gripElements: null,
  };

  // States
  const gripsOpenState = createDerivedState({ initialState: false, scheduler });

  const gripsOpen = createReadableState({ state: gripsOpenState });

  // CommandListeners
  const gripDragStartEmitter = createEmitter<OnGripDragStartCallbackFn>();

  const configPort: TableGripsConfigPort = {
    getGripOptions() {
      const options = gripRegistry.options;
      const gripOptions = {
        getRowAnchorStyle: options?.getRowAnchorStyle ?? defaultOptions.getRowAnchorStyle,
        getColAnchorStyle: options?.getColAnchorStyle ?? defaultOptions.getColAnchorStyle,
        hideDelayMs: options?.hideDelayMs ?? defaultOptions.hideDelayMs,
      };

      return gripOptions;
    },

    bindGripsOpen(params) {
      const unbind = gripsOpenState.bind(params);

      return unbind;
    },

    onGripDragStart(callback) {
      return gripDragStartEmitter.subscribe(callback);
    },

    createGripElements() {
      if (internals.gripElements) {
        throw new Error("Grip elements were already created.");
      }

      const gripElements = {
        row: gripRegistry.create(getContext("row")),
        col: gripRegistry.create(getContext("col")),
      };

      internals.gripElements = gripElements;

      return gripElements;
    },

    removeGripElements() {
      if (!internals.gripElements) {
        throw new Error("Grip elements weren't created.");
      }

      gripRegistry.remove(internals.gripElements.row);
      gripRegistry.remove(internals.gripElements.col);

      internals.gripElements = null;
    },
  };

  const publicPort: TableGripsPublicPort = {
    get gripsOpen() {
      return gripsOpen;
    },

    gripDragStart(params) {
      gripDragStartEmitter.emit(params);
    },
  };

  return { configPort, publicPort };
};
