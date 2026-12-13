import type { ComponentsStore } from "#components-store";

export type OnSwapCallbackFn = () => void;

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
