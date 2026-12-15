import { createEmitter } from "#utilities";

import type {
  CreateSwapToSourcePlaceholderPortNextResult,
  OnSwapCallbackFn,
  SwapToSourcePlaceholderConfigPortNext,
  SwapToSourcePlaceholderPublicPortNext,
} from "./SwapToSourcePlaceholderPortNext-types";

/*
 * Sends a handle's swap command to the configure phase (see handleSwapToSourcePlaceholderNext), which replaces the
 * handle's component with a SourcePlaceholder.
 */
export const createSwapToSourcePlaceholderPortNext =
  (): CreateSwapToSourcePlaceholderPortNextResult => {
    // CommandListeners
    const swapEmitter = createEmitter<OnSwapCallbackFn>();

    const configPort: SwapToSourcePlaceholderConfigPortNext = {
      onSwap(callback) {
        const unsubscribe = swapEmitter.subscribe(callback);

        return unsubscribe;
      },
    };

    const publicPort: SwapToSourcePlaceholderPublicPortNext = {
      swap() {
        swapEmitter.emit();
      },
    };

    return { configPort, publicPort };
  };
