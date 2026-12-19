import { contentLineRole, nestedEditableRole } from "@rangex/core";

import type { GetMentionPartsParams, GetMentionPartsResult } from "./GetMentionParts-types";

/*
 * Returns the mention's parts: its inline, the InlineComponent itself, its nestedEditable, the single-line editable
 * that must be its first child, and its contentLine, the ContentLine that must be the nestedEditable's first child.
 */
export const getMentionParts = ({
  inlineComponent,
}: GetMentionPartsParams): GetMentionPartsResult => {
  const [nestedEditable] = inlineComponent.$$childNodes;

  if (nestedEditable?.$$editorRole !== nestedEditableRole) {
    throw new Error("Mention's first child must be the NestedEditable.");
  }

  const [contentLine] = nestedEditable.$$childNodes;

  if (contentLine?.$$editorRole !== contentLineRole) {
    throw new Error("Mention's NestedEditable's first child must be the ContentLine.");
  }

  return {
    inline: inlineComponent,
    nestedEditable,
    contentLine,
  };
};
