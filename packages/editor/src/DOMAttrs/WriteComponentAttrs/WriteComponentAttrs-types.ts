import type { ComponentAttrs, ComponentAttrsShape, ComponentElements } from "../_Utilities";

export interface WriteComponentAttrsParams<TComponentAttrsShape extends ComponentAttrsShape> {
  componentElements: ComponentElements<TComponentAttrsShape>;
  componentAttrs: ComponentAttrs<TComponentAttrsShape>;
}
