import type { TableLimits } from "#components/Table";
import { createEmitter } from "#utilities";

import type { AdapterName } from "../Utilities-types";
import type {
  AttrValidatorsAdapterName,
  AttrValidatorsByAdapter,
  OnSourceResolveCallbackFn,
  OnSwapToSourcePlaceholderCallbackFn,
  SourceResolveDetail,
} from "./AdapterBus-types";

export const sourceTypes = ["audio", "embed", "image", "video"] satisfies AdapterName[];

/**
 * Lets Adapters talk to each other and share what they provide (e.g. which Adapters the editor was built with), without
 * holding direct references to one another. What the Adapters register is only complete once every Adapter has been
 * created, so read it from the configure phase on. The attribute validators and the Table's limits are the exception:
 * createEditor registers them from the SnapshotSchema before any Adapter is created.
 */
export class AdapterBus {
  #registeredAdapters: Set<AdapterName> = new Set();

  #registeredAttrValidators = new Map<
    AttrValidatorsAdapterName,
    AttrValidatorsByAdapter[AttrValidatorsAdapterName]
  >();

  #tableLimits: TableLimits | null = null;

  #sourceResolveEmitter = createEmitter<OnSourceResolveCallbackFn>();
  #swapToSourcePlaceholderEmitter = createEmitter<OnSwapToSourcePlaceholderCallbackFn>();

  registerAdapter(name: AdapterName) {
    this.#registeredAdapters.add(name);
  }

  hasAdapter(name: AdapterName): boolean {
    return this.#registeredAdapters.has(name);
  }

  registerAttrValidators<Name extends AttrValidatorsAdapterName>(
    name: Name,
    attrValidators: AttrValidatorsByAdapter[Name],
  ) {
    this.#registeredAttrValidators.set(name, attrValidators);
  }

  getAttrValidators<Name extends AttrValidatorsAdapterName>(
    name: Name,
  ): AttrValidatorsByAdapter[Name] {
    const attrValidators = this.#registeredAttrValidators.get(name);

    if (!attrValidators) {
      throw new Error(
        `${name} Adapter's attribute validators weren't registered: add it to the SnapshotSchema's components.`,
      );
    }

    return attrValidators as AttrValidatorsByAdapter[Name];
  }

  registerTableLimits(tableLimits: TableLimits) {
    this.#tableLimits = tableLimits;
  }

  getTableLimits(): TableLimits {
    if (!this.#tableLimits) {
      throw new Error(
        "Table Adapter's limits weren't registered: add it to the SnapshotSchema's components.",
      );
    }

    return this.#tableLimits;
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
