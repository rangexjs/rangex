import type { CaptionPosition } from "#components/_Utilities";
import { createDerivedState, createEmitter, createWritableState } from "#utilities";

import type {
  CaptionConfigPort,
  CaptionPublicPort,
  CreateCaptionPortParams,
  CreateCaptionPortResult,
  OnSetCaptionEnabledCallbackFn,
  OnSetCaptionPositionCallbackFn,
} from "./CaptionPort-types";

/*
 * Holds one source component's caption state for its handle: whether it has a caption and where. Both are bound by the
 * configure phase (see handleCaptionState), which also applies the values set on the public side.
 */
export const createCaptionPort = ({
  scheduler,
}: CreateCaptionPortParams): CreateCaptionPortResult => {
  // States
  const captionEnabledState = createDerivedState({ initialState: false, scheduler });
  const captionPositionState = createDerivedState<CaptionPosition>({
    initialState: "below",
    scheduler,
  });

  // CommandListeners
  const setCaptionEnabledEmitter = createEmitter<OnSetCaptionEnabledCallbackFn>();
  const setCaptionPositionEmitter = createEmitter<OnSetCaptionPositionCallbackFn>();

  const captionEnabled = createWritableState({
    state: captionEnabledState,
    set: (value) => {
      setCaptionEnabledEmitter.emit(value);
    },
  });

  const captionPosition = createWritableState({
    state: captionPositionState,
    set: (value) => {
      setCaptionPositionEmitter.emit(value);
    },
  });

  const configPort: CaptionConfigPort = {
    bindCaptionEnabled(params) {
      const unbind = captionEnabledState.bind(params);

      return unbind;
    },

    bindCaptionPosition(params) {
      const unbind = captionPositionState.bind(params);

      return unbind;
    },

    onSetCaptionEnabled(callback) {
      const unsubscribe = setCaptionEnabledEmitter.subscribe(callback);

      return unsubscribe;
    },

    onSetCaptionPosition(callback) {
      const unsubscribe = setCaptionPositionEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  const publicPort: CaptionPublicPort = {
    get captionEnabled() {
      return captionEnabled;
    },

    get captionPosition() {
      return captionPosition;
    },
  };

  return { configPort, publicPort };
};
