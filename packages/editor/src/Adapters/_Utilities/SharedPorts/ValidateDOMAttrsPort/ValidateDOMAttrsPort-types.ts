import type { ComponentAttrsPatch, ComponentAttrsShape } from "#dom-attrs";

import type { ValidateDOMAttrsProviderFn, ValidateDOMAttrsResult } from "../DOMAttrsPortNext";

export interface ValidateDOMAttrsConfigPort<TShape extends ComponentAttrsShape> {
  registerValidateDOMAttrs(provider: ValidateDOMAttrsProviderFn<TShape>): void;
}

export interface ValidateDOMAttrsPublicPort<TShape extends ComponentAttrsShape> {
  validateDOMAttrs(patch: ComponentAttrsPatch<TShape>): ValidateDOMAttrsResult<TShape>;
}

export interface ValidateDOMAttrsPort<TShape extends ComponentAttrsShape> {
  configPort: ValidateDOMAttrsConfigPort<TShape>;
  publicPort: ValidateDOMAttrsPublicPort<TShape>;
}

export interface CreateValidateDOMAttrsPortResult<
  TShape extends ComponentAttrsShape,
> extends ValidateDOMAttrsPort<TShape> {}
