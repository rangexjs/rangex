import type {
  CreateBlockComponentParams,
  CreateInlineComponentParams,
  CreateNestedEditableParams,
} from "@rangex/core";

import type { BlockComponentName, InlineComponentName } from "../../ComponentsName";

// The state of a component's BlockComponent that a definition fixes: everything but its children, its attributes and
// its storage
export interface BlockComponentDefinition extends Pick<
  CreateBlockComponentParams,
  "content" | "editState" | "shouldSelectBeforeRemove" | "shouldSelectOnNavigation"
> {
  name: BlockComponentName;
}

// The state of a component's InlineComponent that a definition fixes: everything but its children, its attributes and
// its storage
export interface InlineComponentDefinition extends Pick<
  CreateInlineComponentParams,
  "content" | "editState" | "shouldSelectBeforeRemove" | "shouldSelectOnNavigation"
> {
  name: InlineComponentName;
}

// The state of a component's NestedEditable that a definition fixes: everything but its content and its attributes
export interface NestedEditableDefinition extends Pick<
  CreateNestedEditableParams,
  | "display"
  | "editState"
  | "allowedComponents"
  | "allowedContentLineLocalNames"
  | "allowedContentLineStyleAttrNames"
  | "allowedGlyphFormatterStyleAttrNames"
  | "allowedGlyphFormatterInlineTags"
> {}
