import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import type {
  CreateUndoRedoAdapterParams,
  CreateUndoRedoAdapterResult,
  OnStepBackCallbackFn,
  OnStepForwardCallbackFn,
  UndoRedoConfigPort,
  UndoRedoConfigPortProps,
  UndoRedoPublicPort,
  UndoRedoPublicPortProps,
} from "./UndoRedoAdapter-types";

export const createUndoRedoAdapter = (
  ...params: CreateUndoRedoAdapterParams
): CreateUndoRedoAdapterResult => {
  const [_settings, { scheduler }] = params;

  // States
  const canStepBackState = createDerivedState({ initialState: false, scheduler });
  const canStepForwardState = createDerivedState({ initialState: false, scheduler });

  const canStepBack = createReadableState({ state: canStepBackState });
  const canStepForward = createReadableState({ state: canStepForwardState });

  // CommandListeners
  const stepBackEmitter = createEmitter<OnStepBackCallbackFn>();
  const stepForwardEmitter = createEmitter<OnStepForwardCallbackFn>();

  const configPort: UndoRedoConfigPort = extendObjectProperties({}, {
    bindCanStepBack(params) {
      const unbind = canStepBackState.bind(params);

      return unbind;
    },

    bindCanStepForward(params) {
      const unbind = canStepForwardState.bind(params);

      return unbind;
    },

    onStepBack(callback) {
      return stepBackEmitter.subscribe(callback);
    },

    onStepForward(callback) {
      return stepForwardEmitter.subscribe(callback);
    },
  } satisfies UndoRedoConfigPortProps);

  const publicPort: UndoRedoPublicPort = extendObjectProperties({}, {
    get canStepBack() {
      return canStepBack;
    },

    get canStepForward() {
      return canStepForward;
    },

    stepBack() {
      stepBackEmitter.emit();
    },

    stepForward() {
      stepForwardEmitter.emit();
    },
  } satisfies UndoRedoPublicPortProps);

  return { configPort, publicPort };
};
