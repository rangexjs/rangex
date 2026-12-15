import type { ComponentAttrs, ComponentAttrsShape } from "#dom-attrs";
import { createDerivedState, createProvider, createReadableState } from "#utilities";

import type {
  ChangeDOMAttrsProviderFn,
  CreateDOMAttrsPortNextParams,
  CreateDOMAttrsPortNextResult,
  DOMAttrsConfigPortNext,
  DOMAttrsPublicPortNext,
  ValidateDOMAttrsProviderFn,
} from "./DOMAttrsPortNext-types";

/*
 * Holds one component's attributes for its handle, and passes validateDOMAttrs and changeDOMAttrs to the providers
 * registered by the configure phase (see handleDOMAttrsNext), as they need the editor to validate and write.
 */
export const createDOMAttrsPortNext = <TShape extends ComponentAttrsShape>({
  scheduler,
}: CreateDOMAttrsPortNextParams): CreateDOMAttrsPortNextResult<TShape> => {
  // Providers
  const validateDOMAttrsProvider =
    createProvider<ValidateDOMAttrsProviderFn<TShape>>("ValidateDOMAttrs");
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

    registerValidateDOMAttrs(provider) {
      validateDOMAttrsProvider.register(provider);
    },

    registerChangeDOMAttrs(provider) {
      changeDOMAttrsProvider.register(provider);
    },
  };

  const publicPort: DOMAttrsPublicPortNext<TShape> = {
    get domAttrs() {
      return domAttrs;
    },

    validateDOMAttrs(patch) {
      const result = validateDOMAttrsProvider.call(patch);

      return result;
    },

    changeDOMAttrs(patch) {
      const result = changeDOMAttrsProvider.call(patch);

      return result;
    },
  };

  return { configPort, publicPort };
};
