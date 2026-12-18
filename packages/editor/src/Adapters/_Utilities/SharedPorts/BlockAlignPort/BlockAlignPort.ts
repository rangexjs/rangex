import { createDerivedState, createEmitter, createWritableState } from "#utilities";

import type {
  BlockAlignConfigPort,
  BlockAlignPublicPort,
  BlockAlignValue,
  CreateBlockAlignPortParams,
  CreateBlockAlignPortResult,
  OnSetAlignCallbackFn,
} from "./BlockAlignPort-types";

/*
 * Holds one block component's alignment for its handle. The alignment is bound by the configure phase (see
 * handleBlockAlignState), which also applies the values set on the public side.
 */
export const createBlockAlignPort = ({
  scheduler,
}: CreateBlockAlignPortParams): CreateBlockAlignPortResult => {
  // States
  const alignState = createDerivedState<BlockAlignValue>({ initialState: "center", scheduler });

  // CommandListeners
  const setAlignEmitter = createEmitter<OnSetAlignCallbackFn>();

  const align = createWritableState({
    state: alignState,
    set: (value) => {
      setAlignEmitter.emit(value);
    },
  });

  const configPort: BlockAlignConfigPort = {
    bindAlign(params) {
      const unbind = alignState.bind(params);

      return unbind;
    },

    onSetAlign(callback) {
      const unsubscribe = setAlignEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  const publicPort: BlockAlignPublicPort = {
    get align() {
      return align;
    },
  };

  return { configPort, publicPort };
};
