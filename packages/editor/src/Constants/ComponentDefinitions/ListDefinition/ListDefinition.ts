import { componentsName } from "../../ComponentsName";
import type { ListDefinition } from "./ListDefinition-types";

/*
 * The state of every list's BlockComponent, List and items' NestedEditables: createList builds them with this, and a
 * snapshot's list must match it. The List's localName is chosen when the list is created, so it's left out. An item
 * only allows inline components, each listed by name, so a new component stays out until it's added.
 */
export const listDefinition = {
  blockComponent: {
    name: componentsName.list,
    content: { type: "list" },
    editState: "inherit",
    shouldSelectBeforeRemove: false,
    shouldSelectOnNavigation: false,
  },
  list: {
    lineType: "multi-line",
    editState: "inherit",
  },
  itemNestedEditable: {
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
} satisfies ListDefinition;
