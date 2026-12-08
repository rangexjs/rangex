import { componentsName } from "../../ComponentsName";
import type { BlockQuoteDefinition } from "./BlockQuoteDefinition-types";

/*
 * The state of every block quote's BlockComponent and NestedEditable: createBlockQuote builds them with this, and a
 * snapshot's block quote must match it. Only the listed inline components are allowed in the NestedEditable, so a new
 * component stays out until it's added.
 */
export const blockQuoteDefinition = {
  blockComponent: {
    name: componentsName.blockQuote,
    content: { type: "styled-block" },
    editState: "inherit",
    shouldSelectBeforeRemove: false,
    shouldSelectOnNavigation: false,
  },
  nestedEditable: {
    display: "block multi-line",
    editState: "inherit",
    allowedComponents: [
      componentsName.link,
      componentsName.mention,
      componentsName.templateVariable,
      componentsName.comment,
    ],
    allowedContentLineLocalNames: null,
    allowedContentLineStyleAttrNames: null,
    allowedGlyphFormatterStyleAttrNames: null,
    allowedGlyphFormatterInlineTags: null,
  },
} satisfies BlockQuoteDefinition;
