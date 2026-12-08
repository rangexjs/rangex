import { componentsName } from "../../ComponentsName";
import type { CodeBlockDefinition } from "./CodeBlockDefinition-types";

/*
 * The state of every code block's BlockComponent, List and lines' NestedEditables: createCodeBlock builds them with
 * this, and a snapshot's code block must match it. A line is plain text: no component, line tag, style or inline tag
 * is allowed in it.
 */
export const codeBlockDefinition = {
  blockComponent: {
    name: componentsName.codeBlock,
    content: { type: "list" },
    editState: "inherit",
    shouldSelectBeforeRemove: false,
    shouldSelectOnNavigation: false,
  },
  list: {
    localName: "ol",
    lineType: "single-line",
    editState: "inherit",
  },
  lineNestedEditable: {
    display: "block single-line",
    editState: "inherit",
    allowedComponents: [],
    allowedContentLineLocalNames: [],
    allowedContentLineStyleAttrNames: [],
    allowedGlyphFormatterStyleAttrNames: [],
    allowedGlyphFormatterInlineTags: [],
  },
} satisfies CodeBlockDefinition;
