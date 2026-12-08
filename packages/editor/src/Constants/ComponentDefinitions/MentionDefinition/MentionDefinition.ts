import { componentsName } from "../../ComponentsName";
import type { MentionDefinition } from "./MentionDefinition-types";

/*
 * The state of every mention's InlineComponent and NestedEditable: createMention builds them with this, and a
 * snapshot's mention must match it. No component is allowed in the NestedEditable.
 */
export const mentionDefinition = {
  inlineComponent: {
    name: componentsName.mention,
    content: { type: "custom" },
    editState: "false",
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
} satisfies MentionDefinition;
