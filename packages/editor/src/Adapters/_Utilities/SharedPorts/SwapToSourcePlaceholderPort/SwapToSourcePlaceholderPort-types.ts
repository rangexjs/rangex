import type { ComponentsStore } from "#components-store";

import type { OnSwapCallbackFn } from "../SwapToSourcePlaceholderPortNext";

export interface SwapToSourcePlaceholderConfigPort {
  readonly canSwap: boolean;

  onSwap(callback: OnSwapCallbackFn): () => void;
}

export interface SwapToSourcePlaceholderPublicPort {
  readonly canSwap: boolean;

  swap(): void;
}

export interface SwapToSourcePlaceholderPort {
  configPort: SwapToSourcePlaceholderConfigPort;
  publicPort: SwapToSourcePlaceholderPublicPort;
}

export interface CreateSwapToSourcePlaceholderPortParams {
  componentsStore: ComponentsStore;
}

export interface CreateSwapToSourcePlaceholderPortResult extends SwapToSourcePlaceholderPort {}
