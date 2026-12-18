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

export interface DOMAttrsConfigPort<TShape extends ComponentAttrsShape> {
  bindDOMAttrs(params: BindDerivedStateParams<ComponentAttrs<TShape> | null>): () => void;

  registerChangeDOMAttrs(provider: ChangeDOMAttrsProviderFn<TShape>): void;
}

export interface DOMAttrsPublicPort<TShape extends ComponentAttrsShape> {
  readonly domAttrs: ReadableState<ComponentAttrs<TShape> | null>;

  changeDOMAttrs(patch: ComponentAttrsPatch<TShape>): ChangeDOMAttrsResult<TShape>;
}

export interface DOMAttrsPort<TShape extends ComponentAttrsShape> {
  configPort: DOMAttrsConfigPort<TShape>;
  publicPort: DOMAttrsPublicPort<TShape>;
}

export interface CreateDOMAttrsPortParams {
  scheduler: Scheduler;
}

export interface CreateDOMAttrsPortResult<
  TShape extends ComponentAttrsShape,
> extends DOMAttrsPort<TShape> {}
