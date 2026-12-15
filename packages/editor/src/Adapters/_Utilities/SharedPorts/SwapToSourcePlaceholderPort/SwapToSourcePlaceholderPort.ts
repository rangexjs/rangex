import { componentsName } from "#constants";
import { createEmitter } from "#utilities";

import type { OnSwapCallbackFn } from "../SwapToSourcePlaceholderPortNext";
import type {
  CreateSwapToSourcePlaceholderPortParams,
  CreateSwapToSourcePlaceholderPortResult,
  SwapToSourcePlaceholderConfigPort,
  SwapToSourcePlaceholderPublicPort,
} from "./SwapToSourcePlaceholderPort-types";

export const createSwapToSourcePlaceholderPort = ({
  componentsStore,
}: CreateSwapToSourcePlaceholderPortParams): CreateSwapToSourcePlaceholderPortResult => {
  // CommandListeners
  const swapEmitter = createEmitter<OnSwapCallbackFn>();

  const configPort: SwapToSourcePlaceholderConfigPort = {
    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    onSwap(callback) {
      return swapEmitter.subscribe(callback);
    },
  };

  const publicPort: SwapToSourcePlaceholderPublicPort = {
    get canSwap() {
      return componentsStore.has(componentsName.sourcePlaceholder);
    },

    swap() {
      swapEmitter.emit();
    },
  };

  return { configPort, publicPort };
};
