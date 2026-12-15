import type { ComponentAttrsShape } from "#dom-attrs";
import { createProvider } from "#utilities";

import type { ValidateDOMAttrsProviderFn } from "../DOMAttrsPortNext";
import type {
  CreateValidateDOMAttrsPortResult,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
} from "./ValidateDOMAttrsPort-types";

/*
 * Validates a component's attributes without a component, e.g. before inserting one. Passes validateDOMAttrs to the
 * provider registered by the configure phase (see handleValidateDOMAttrs).
 */
export const createValidateDOMAttrsPort = <
  TShape extends ComponentAttrsShape,
>(): CreateValidateDOMAttrsPortResult<TShape> => {
  // Providers
  const validateDOMAttrsProvider =
    createProvider<ValidateDOMAttrsProviderFn<TShape>>("ValidateDOMAttrs");

  const configPort: ValidateDOMAttrsConfigPort<TShape> = {
    registerValidateDOMAttrs(provider) {
      validateDOMAttrsProvider.register(provider);
    },
  };

  const publicPort: ValidateDOMAttrsPublicPort<TShape> = {
    validateDOMAttrs(patch) {
      const result = validateDOMAttrsProvider.call(patch);

      return result;
    },
  };

  return { configPort, publicPort };
};
