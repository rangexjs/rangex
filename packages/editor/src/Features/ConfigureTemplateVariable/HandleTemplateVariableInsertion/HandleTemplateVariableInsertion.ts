import { createContentLine } from "@rangex/core";

import {
  createTemplateVariable,
  validateTemplateVariableParams,
} from "#components/TemplateVariable";
import { getRootStorage } from "#root";

import { canInsertTemplateVariable } from "../_Utilities";
import type { HandleTemplateVariableInsertionParams } from "./HandleTemplateVariableInsertion-types";

/*
 * Subscribes to insertion requests and inserts a template variable component for the requested
 * field at the cursor, with its display text resolved from the stored values. A selection that
 * can't take one, or a field that can't be placed, is ignored. Returns a cleanup function.
 */
export const handleTemplateVariableInsertion = ({
  configPort,
  editorAPI,
}: HandleTemplateVariableInsertionParams) => {
  const unsubscribe = configPort.onInsert(({ fieldName }) => {
    const { rootEditable } = editorAPI;

    if (!canInsertTemplateVariable({ editorAPI })) {
      console.warn("handleTemplateVariableInsertion: selection can't take a template variable.");
      return;
    }

    const { templateVariable: storage } = getRootStorage({ rootEditable });

    const mismatches = validateTemplateVariableParams({
      fieldName,
      fieldsConfig: configPort.fieldsConfig,
      storage,
    });

    if (mismatches) {
      console.warn("handleTemplateVariableInsertion: params are invalid.", mismatches);
      return;
    }

    const templateVariable = createTemplateVariable({
      fieldName,
      displayText: storage[fieldName],
    });

    const selection = editorAPI.getEditorSelection();
    const { fromText, fromOffset } = selection.getBoundaryPoints();

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();

    editorAPI.insertNode({
      fromNode: fromText,
      fromOffset,
      lines: [createContentLine({ localName: "p", childNodes: [templateVariable] })],
      breakBeforeInsert: false,
    });

    snapshotTimeline.registerSnapshotBoundary();

    editorAPI.focus();
  });

  return () => {
    unsubscribe();
  };
};
