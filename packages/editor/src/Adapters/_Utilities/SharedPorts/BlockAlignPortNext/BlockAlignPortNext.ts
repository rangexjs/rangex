import { createDerivedState, createEmitter, createWritableState } from "#utilities";

import type {
  BlockAlignConfigPortNext,
  BlockAlignPublicPortNext,
  BlockAlignValue,
  CreateBlockAlignPortNextParams,
  CreateBlockAlignPortNextResult,
  OnSetAlignCallbackFn,
} from "./BlockAlignPortNext-types";

/*
 * Holds one block component's alignment for its handle. The alignment is bound by the configure phase (see
 * handleBlockAlignStateNext), which also applies the values set on the public side.
 */
export const createBlockAlignPortNext = ({
  scheduler,
}: CreateBlockAlignPortNextParams): CreateBlockAlignPortNextResult => {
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

  const configPort: BlockAlignConfigPortNext = {
    bindAlign(params) {
      const unbind = alignState.bind(params);

      return unbind;
    },

    onSetAlign(callback) {
      const unsubscribe = setAlignEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  const publicPort: BlockAlignPublicPortNext = {
    get align() {
      return align;
    },
  };

  return { configPort, publicPort };
};
