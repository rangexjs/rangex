import { createEmitter } from "#utilities";

import type { AdapterName } from "../Utilities-types";
import type {
  OnSourceResolveCallbackFn,
  OnSwapToSourcePlaceholderCallbackFn,
  SourceResolveDetail,
} from "./AdapterBus-types";

export const sourceTypes = ["audio", "embed", "image", "video"] satisfies AdapterName[];

/**
 * Lets Adapters talk to each other and share what they provide (e.g. which Adapters the editor was built with), without
 * holding direct references to one another. What the Adapters register is only complete once every Adapter has been
 * created, so read it from the configure phase on. The components' settings are in the ComponentsStore, not here.
 */
export class AdapterBus {
  #registeredAdapters: Set<AdapterName> = new Set();

  #sourceResolveEmitter = createEmitter<OnSourceResolveCallbackFn>();
  #swapToSourcePlaceholderEmitter = createEmitter<OnSwapToSourcePlaceholderCallbackFn>();

  registerAdapter(name: AdapterName) {
    this.#registeredAdapters.add(name);
  }

  hasAdapter(name: AdapterName): boolean {
    return this.#registeredAdapters.has(name);
  }

  onSourceResolve(callback: OnSourceResolveCallbackFn) {
    return this.#sourceResolveEmitter.subscribe(callback);
  }

  emitSourceResolve(params: SourceResolveDetail) {
    this.#sourceResolveEmitter.emit(params);
  }

  onSwapToSourcePlaceholder(callback: OnSwapToSourcePlaceholderCallbackFn) {
    return this.#swapToSourcePlaceholderEmitter.subscribe(callback);
  }

  emitSwapToSourcePlaceholder() {
    this.#swapToSourcePlaceholderEmitter.emit();
  }
}
