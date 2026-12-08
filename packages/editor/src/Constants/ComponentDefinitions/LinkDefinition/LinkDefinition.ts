import { componentsName } from "../../ComponentsName";
import type { LinkDefinition } from "./LinkDefinition-types";

/*
 * The state of every link's InlineComponent and NestedEditable: createLink builds them with this, and a snapshot's link
 * must match it. No component is allowed in the NestedEditable.
 */
export const linkDefinition = {
  inlineComponent: {
    name: componentsName.link,
    content: { type: "bound-text", unwrap: "if-empty" },
    editState: "inherit",
    shouldSelectBeforeRemove: false,
    shouldSelectOnNavigation: false,
  },
  nestedEditable: {
    display: "inline",
    editState: "inherit",
    allowedComponents: [],
    allowedContentLineLocalNames: null,
    allowedContentLineStyleAttrNames: null,
    allowedGlyphFormatterStyleAttrNames: null,
    allowedGlyphFormatterInlineTags: null,
  },
} satisfies LinkDefinition;
