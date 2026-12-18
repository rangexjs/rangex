export type OnSwapCallbackFn = () => void;

export interface SwapToSourcePlaceholderConfigPort {
  onSwap(callback: OnSwapCallbackFn): () => void;
}

export interface SwapToSourcePlaceholderPublicPort {
  swap(): void;
}

export interface SwapToSourcePlaceholderPort {
  configPort: SwapToSourcePlaceholderConfigPort;
  publicPort: SwapToSourcePlaceholderPublicPort;
}

export interface CreateSwapToSourcePlaceholderPortResult extends SwapToSourcePlaceholderPort {}
