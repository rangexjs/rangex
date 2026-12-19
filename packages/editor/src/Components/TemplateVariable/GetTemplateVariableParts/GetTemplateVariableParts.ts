import { contentLineRole, nestedEditableRole } from "@rangex/core";

import type {
  GetTemplateVariablePartsParams,
  GetTemplateVariablePartsResult,
} from "./GetTemplateVariableParts-types";

/*
 * Returns the template variable's parts: its inline, the InlineComponent itself, its nestedEditable, the single-line editable
 * that must be its first child, and its contentLine, the ContentLine that must be the nestedEditable's first child.
 */
export const getTemplateVariableParts = ({
  inlineComponent,
}: GetTemplateVariablePartsParams): GetTemplateVariablePartsResult => {
  const [nestedEditable] = inlineComponent.$$childNodes;

  if (nestedEditable?.$$editorRole !== nestedEditableRole) {
    throw new Error("TemplateVariable's first child must be the NestedEditable.");
  }

  const [contentLine] = nestedEditable.$$childNodes;

  if (contentLine?.$$editorRole !== contentLineRole) {
    throw new Error("TemplateVariable's NestedEditable's first child must be the ContentLine.");
  }

  return {
    inline: inlineComponent,
    nestedEditable,
    contentLine,
  };
};
