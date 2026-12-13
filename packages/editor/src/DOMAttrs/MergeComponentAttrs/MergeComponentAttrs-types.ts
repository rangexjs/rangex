import type { ComponentAttrs, ComponentAttrsPatch, ComponentAttrsShape } from "../_Utilities";

export interface MergeComponentAttrsParams<TComponentAttrsShape extends ComponentAttrsShape> {
  componentAttrs: ComponentAttrs<TComponentAttrsShape>;
  componentAttrsPatch: ComponentAttrsPatch<TComponentAttrsShape>;
}

export type MergeComponentAttrsResult<TComponentAttrsShape extends ComponentAttrsShape> =
  ComponentAttrs<TComponentAttrsShape>;
