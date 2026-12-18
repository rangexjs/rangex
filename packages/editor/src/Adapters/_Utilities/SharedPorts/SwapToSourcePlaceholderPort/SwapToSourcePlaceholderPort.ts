import { createEmitter } from "#utilities";

import type {
  CreateSwapToSourcePlaceholderPortResult,
  OnSwapCallbackFn,
  SwapToSourcePlaceholderConfigPort,
  SwapToSourcePlaceholderPublicPort,
} from "./SwapToSourcePlaceholderPort-types";

/*
 * Sends a handle's swap command to the configure phase (see handleSwapToSourcePlaceholder), which replaces the
 * handle's component with a SourcePlaceholder.
 */
export const createSwapToSourcePlaceholderPort = (): CreateSwapToSourcePlaceholderPortResult => {
  // CommandListeners
  const swapEmitter = createEmitter<OnSwapCallbackFn>();

  const configPort: SwapToSourcePlaceholderConfigPort = {
    onSwap(callback) {
      const unsubscribe = swapEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  const publicPort: SwapToSourcePlaceholderPublicPort = {
    swap() {
      swapEmitter.emit();
    },
  };

  return { configPort, publicPort };
};
