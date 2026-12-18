import type { Component, EditorAPI } from "@rangex/core";

import type { DOMAttrsConfigPort } from "#adapters";
import type {
  ComponentAttrsPatch,
  ComponentAttrsShape,
  ComponentAttrValidators,
  ComponentElements,
} from "#dom-attrs";

export type NormalizeDOMAttrsFn<TShape extends ComponentAttrsShape> = <
  TDOMAttrs extends ComponentAttrsPatch<TShape>,
>(
  domAttrs: TDOMAttrs,
) => TDOMAttrs;

export type ResolveElementsFn<TComponent extends Component, TShape extends ComponentAttrsShape> = (
  component: TComponent,
) => ComponentElements<TShape>;

export interface HandleDOMAttrsParams<
  TComponent extends Component,
  TShape extends ComponentAttrsShape,
> {
  configPort: DOMAttrsConfigPort<TShape>;
  component: TComponent;
  editorAPI: EditorAPI;
  componentAttrsShape: TShape;
  componentAttrValidators: ComponentAttrValidators<TShape>;
  normalizeDOMAttrs?: NormalizeDOMAttrsFn<TShape>;
  resolveElements: ResolveElementsFn<TComponent, TShape>;
}
