import type { AdapterName } from "../Utilities-types";

/**
 * Tells Adapters which other Adapters the editor was built with, without holding direct references to one another.
 * What the Adapters register is only complete once every Adapter has been created, so read it from the configure phase
 * on. Which components the editor has is in the ComponentsStore, not here.
 */
export class AdapterBus {
  #registeredAdapters: Set<AdapterName> = new Set();

  registerAdapter(name: AdapterName) {
    this.#registeredAdapters.add(name);
  }

  hasAdapter(name: AdapterName): boolean {
    return this.#registeredAdapters.has(name);
  }
}
