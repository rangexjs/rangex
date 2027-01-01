import { collectShadowRoots } from "../CollectShadowRoots";
import type { FindLineAtPointParams, FindLineAtPointResult } from "./FindLineAtPoint-types";

/*
 * Finds the Line based on clientX/clientY.
 */
export const findLineAtPoint = ({
  editorAPI,
  clientX,
  clientY,
}: FindLineAtPointParams): FindLineAtPointResult => {
  const { shadowRoot, rootEditable } = editorAPI;
  const editorHost = shadowRoot.host;

  const shadowRoots = collectShadowRoots({ editorAPI });

  const caretPosition = document.caretPositionFromPoint(clientX, clientY, {
    shadowRoots,
  });

  if (!caretPosition) {
    return null;
  }

  const { offsetNode } = caretPosition;

  const line = rootEditable.$$childNodes.find((line) => line.contains(offsetNode));

  if (line) {
    return line;
  }

  const slottedElement = [...editorHost.children].find((child) => child.contains(offsetNode));

  const assignedSlot = slottedElement?.assignedSlot;

  if (!assignedSlot) {
    return null;
  }

  const assignedLine = rootEditable.$$childNodes.find((line) => line.contains(assignedSlot));

  return assignedLine ?? null;
};
