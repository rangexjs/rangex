import { componentsName } from "../../ComponentsName";
import type { TemplateVariableDefinition } from "./TemplateVariableDefinition-types";

/*
 * The state of every template variable's InlineComponent and NestedEditable: createTemplateVariable builds them with
 * this, and a snapshot's template variable must match it. Its text is plain: no component, line tag, style or inline
 * tag is allowed in the NestedEditable.
 */
export const templateVariableDefinition = {
  inlineComponent: {
    name: componentsName.templateVariable,
    content: { type: "custom" },
    editState: "false",
    shouldSelectBeforeRemove: false,
    shouldSelectOnNavigation: true,
  },
  nestedEditable: {
    display: "inline",
    editState: "inherit",
    allowedComponents: [],
    allowedContentLineLocalNames: [],
    allowedContentLineStyleAttrNames: [],
    allowedGlyphFormatterStyleAttrNames: [],
    allowedGlyphFormatterInlineTags: [],
  },
} satisfies TemplateVariableDefinition;
