import {
  createDerivedState,
  createEmitter,
  createReadableState,
  createWritableState,
} from "#utilities";

import type {
  OnGripDragStartCallbackFn,
  OnGripMoveCallbackFn,
  OnGripSelectCallbackFn,
  OnSetLockedGripCallbackFn,
  TableAxis,
} from "../../TableAdapter-types";
import type {
  CreateTableGripsPortParams,
  CreateTableGripsPortResult,
  TableGripsConfigPort,
  TableGripsPortInternals,
  TableGripsPublicPort,
} from "./CreateTableGripsPort-types";

/*
 * Holds one table's grip elements, one per axis, for its handle: creates them in the registry with the handle's public
 * side and the axis as context, removes them, exposes whether they're open and which one is locked, hands grip drags,
 * selections and lock changes to the configure phase, and passes on the event of an open grip moving to other rows or
 * columns.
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
  const lockedGripState = createDerivedState<TableAxis | null>({ initialState: null, scheduler });

  const gripsOpen = createReadableState({ state: gripsOpenState });

  // CommandListeners
  const gripDragStartEmitter = createEmitter<OnGripDragStartCallbackFn>();
  const gripSelectEmitter = createEmitter<OnGripSelectCallbackFn>();
  const setLockedGripEmitter = createEmitter<OnSetLockedGripCallbackFn>();

  // Events
  const gripMoveEmitter = createEmitter<OnGripMoveCallbackFn>();

  const lockedGrip = createWritableState({
    state: lockedGripState,
    set: (value) => {
      setLockedGripEmitter.emit(value);
    },
  });

  const readableLockedGrip = createReadableState({ state: lockedGripState });

  const configPort: TableGripsConfigPort = {
    get lockedGrip() {
      return readableLockedGrip;
    },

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

    bindLockedGrip(params) {
      const unbind = lockedGripState.bind(params);

      return unbind;
    },

    onGripDragStart(callback) {
      const unsubscribe = gripDragStartEmitter.subscribe(callback);

      return unsubscribe;
    },

    onGripSelect(callback) {
      const unsubscribe = gripSelectEmitter.subscribe(callback);

      return unsubscribe;
    },

    onSetLockedGrip(callback) {
      const unsubscribe = setLockedGripEmitter.subscribe(callback);

      return unsubscribe;
    },

    notifyGripMove(params) {
      gripMoveEmitter.emit(params);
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

    get lockedGrip() {
      return lockedGrip;
    },

    gripDragStart(params) {
      gripDragStartEmitter.emit(params);
    },

    gripSelect(params) {
      gripSelectEmitter.emit(params);
    },

    onGripMove(callback) {
      const unsubscribe = gripMoveEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  return { configPort, publicPort };
};
