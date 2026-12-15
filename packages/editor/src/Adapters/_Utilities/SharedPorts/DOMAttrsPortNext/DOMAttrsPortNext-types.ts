import type {
  ComponentAttrs,
  ComponentAttrsMismatch,
  ComponentAttrsPatch,
  ComponentAttrsShape,
} from "#dom-attrs";
import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

export type ValidateDOMAttrsResult<TShape extends ComponentAttrsShape> =
  ComponentAttrsMismatch<TShape> | null;

export type ChangeDOMAttrsResult<TShape extends ComponentAttrsShape> =
  ComponentAttrsMismatch<TShape> | null;

export type ValidateDOMAttrsProviderFn<TShape extends ComponentAttrsShape> = (
  patch: ComponentAttrsPatch<TShape>,
) => ValidateDOMAttrsResult<TShape>;

export type ChangeDOMAttrsProviderFn<TShape extends ComponentAttrsShape> = (
  patch: ComponentAttrsPatch<TShape>,
) => ChangeDOMAttrsResult<TShape>;

export interface DOMAttrsConfigPortNext<TShape extends ComponentAttrsShape> {
  bindDOMAttrs(params: BindDerivedStateParams<ComponentAttrs<TShape> | null>): () => void;

  registerValidateDOMAttrs(provider: ValidateDOMAttrsProviderFn<TShape>): void;
  registerChangeDOMAttrs(provider: ChangeDOMAttrsProviderFn<TShape>): void;
}

export interface DOMAttrsPublicPortNext<TShape extends ComponentAttrsShape> {
  readonly domAttrs: ReadableState<ComponentAttrs<TShape> | null>;

  validateDOMAttrs(patch: ComponentAttrsPatch<TShape>): ValidateDOMAttrsResult<TShape>;
  changeDOMAttrs(patch: ComponentAttrsPatch<TShape>): ChangeDOMAttrsResult<TShape>;
}

export interface DOMAttrsPortNext<TShape extends ComponentAttrsShape> {
  configPort: DOMAttrsConfigPortNext<TShape>;
  publicPort: DOMAttrsPublicPortNext<TShape>;
}

export interface CreateDOMAttrsPortNextParams {
  scheduler: Scheduler;
}

export interface CreateDOMAttrsPortNextResult<
  TShape extends ComponentAttrsShape,
> extends DOMAttrsPortNext<TShape> {}
