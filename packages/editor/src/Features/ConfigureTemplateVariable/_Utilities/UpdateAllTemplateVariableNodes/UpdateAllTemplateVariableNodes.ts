import { createContentLine, createFormattableTexts, inlineComponentRole } from "@rangex/core";

import {
  getTemplateVariableParts,
  validateTemplateVariablePlacement,
  validateTemplateVariableStorage,
} from "#components/TemplateVariable";
import { componentsName, createComponentSelector } from "#constants";

import type { UpdateAllTemplateVariableNodesParams } from "./UpdateAllTemplateVariableNodes-types";

const templateVariableSelector = createComponentSelector(componentsName.templateVariable);

/*
 * Re-resolves the display text of every template variable node from the stored values. Nodes whose field can't be
 * placed (e.g. it isn't declared) keep their current text.
 */
export const updateAllTemplateVariableNodes = ({
  rootEditable,
  storage,
  fieldsConfig,
}: UpdateAllTemplateVariableNodesParams) => {
  const nodes = rootEditable.$$querySelectorAll(templateVariableSelector);

  for (const node of nodes) {
    if (node.$$editorRole !== inlineComponentRole) {
      throw new Error("Expected an InlineComponent node.");
    }

    const nodeStorage = node.$$customStorage;

    if (!validateTemplateVariableStorage(nodeStorage)) {
      continue;
    }

    const { fieldName } = nodeStorage;

    const placementMismatch = validateTemplateVariablePlacement({
      fieldName,
      fieldsConfig,
      storage,
    });

    if (placementMismatch) {
      continue;
    }

    const { contentLine } = getTemplateVariableParts({ inlineComponent: node });

    contentLine.$$replaceWith(
      createContentLine({
        localName: "span",
        childNodes: [...createFormattableTexts({ data: storage[fieldName] })],
      }),
    );
  }
};
