import { EditorRange } from "@rangex/core";

import { componentsName } from "#constants";
import { getClosestScopedEditable } from "#engine-links";

import type { CanInsertTemplateVariableParams } from "./CanInsertTemplateVariable-types";

/*
 * Returns true if the current selection can take a template variable: it must be a collapsed caret, and the closest
 * ScopedEditable must allow the component.
 */
export const canInsertTemplateVariable = ({
  editorAPI,
}: CanInsertTemplateVariableParams): boolean => {
  const selection = editorAPI.getEditorSelection();

  const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

  const range = new EditorRange({
    fromNode: fromText,
    fromOffset,
    toNode: toText,
    toOffset,
  });

  if (!range.isSinglePoint) {
    return false;
  }

  const scopedEditable = getClosestScopedEditable({ fromNode: fromText });

  if (!scopedEditable) {
    throw new Error("ScopedEditable can't be null.");
  }

  const { $$allowedComponents } = scopedEditable;

  return (
    $$allowedComponents === null || $$allowedComponents.includes(componentsName.templateVariable)
  );
};
