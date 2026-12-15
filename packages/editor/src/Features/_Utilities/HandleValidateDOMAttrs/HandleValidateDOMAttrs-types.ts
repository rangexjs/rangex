import type { ValidateDOMAttrsConfigPort } from "#adapters";
import type { ComponentAttrsShape, ComponentAttrValidators } from "#dom-attrs";

import type { NormalizeDOMAttrsFn } from "../HandleDOMAttrsNext";

export interface HandleValidateDOMAttrsParams<TShape extends ComponentAttrsShape> {
  configPort: ValidateDOMAttrsConfigPort<TShape>;
  componentAttrsShape: TShape;
  componentAttrValidators: ComponentAttrValidators<TShape>;
  normalizeDOMAttrs?: NormalizeDOMAttrsFn<TShape>;
}
