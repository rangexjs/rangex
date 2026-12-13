import type { EditorElement } from "@rangex/core";

import type { ElementAttrs, ElementAttrsShape } from "../_Utilities";

export interface ReadElementAttrsParams<TElementAttrsShape extends ElementAttrsShape> {
  element: EditorElement;
  elementAttrsShape: TElementAttrsShape;
}

export type ReadElementAttrsResult<TElementAttrsShape extends ElementAttrsShape> =
  ElementAttrs<TElementAttrsShape>;
