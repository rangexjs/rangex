import type { ComponentAttrs, ComponentAttrsShape } from "#dom-attrs";
import { createDerivedState, createProvider, createReadableState } from "#utilities";

import type {
  ChangeDOMAttrsProviderFn,
  CreateDOMAttrsPortNextParams,
  CreateDOMAttrsPortNextResult,
  DOMAttrsConfigPortNext,
  DOMAttrsPublicPortNext,
} from "./DOMAttrsPortNext-types";

/*
 * Holds one component's attributes for its handle, and passes changeDOMAttrs to the provider registered by the configure
 * phase (see handleDOMAttrsNext), as it needs the editor to write.
 */
export const createDOMAttrsPortNext = <TShape extends ComponentAttrsShape>({
  scheduler,
}: CreateDOMAttrsPortNextParams): CreateDOMAttrsPortNextResult<TShape> => {
  // Providers
  const changeDOMAttrsProvider = createProvider<ChangeDOMAttrsProviderFn<TShape>>("ChangeDOMAttrs");

  // States
  const domAttrsState = createDerivedState<ComponentAttrs<TShape> | null>({
    initialState: null,
    scheduler,
  });

  const domAttrs = createReadableState({ state: domAttrsState });

  const configPort: DOMAttrsConfigPortNext<TShape> = {
    bindDOMAttrs(params) {
      const unbind = domAttrsState.bind(params);

      return unbind;
    },

    registerChangeDOMAttrs(provider) {
      changeDOMAttrsProvider.register(provider);
    },
  };

  const publicPort: DOMAttrsPublicPortNext<TShape> = {
    get domAttrs() {
      return domAttrs;
    },

    changeDOMAttrs(patch) {
      const result = changeDOMAttrsProvider.call(patch);

      return result;
    },
  };

  return { configPort, publicPort };
};
