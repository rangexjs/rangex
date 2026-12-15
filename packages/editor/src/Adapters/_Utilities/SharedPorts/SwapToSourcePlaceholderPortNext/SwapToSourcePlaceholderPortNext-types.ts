export type OnSwapCallbackFn = () => void;

export interface SwapToSourcePlaceholderConfigPortNext {
  onSwap(callback: OnSwapCallbackFn): () => void;
}

export interface SwapToSourcePlaceholderPublicPortNext {
  swap(): void;
}

export interface SwapToSourcePlaceholderPortNext {
  configPort: SwapToSourcePlaceholderConfigPortNext;
  publicPort: SwapToSourcePlaceholderPublicPortNext;
}

export interface CreateSwapToSourcePlaceholderPortNextResult extends SwapToSourcePlaceholderPortNext {}
