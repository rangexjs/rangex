import { blockComponentRole, htmlLayoutRole } from "@rangex/core";

import {
  formatNodePath,
  resolveDraftDOMAttrs,
  validateBlockComponentLine,
  validateBlockComponentState,
  validateHTMLLayoutState,
} from "#draft-validation";

import { separatorDefinition } from "../SeparatorDefinition";
import { separatorStoragePattern } from "../SeparatorStorage";
import type {
  ValidateSeparatorDraftParams,
  ValidateSeparatorDraftResult,
} from "./ValidateSeparatorDraft-types";

/*
 * Validates a Separator and its BlockComponentLine, node by node: each node's own state, then its children. It's built
 * as a BlockComponent holding an empty hr. It has no attributes, so every attribute of these nodes is dropped.
 */
export const validateSeparatorDraft = ({
  componentDraft,
}: ValidateSeparatorDraftParams): ValidateSeparatorDraftResult => {
  if (componentDraft.editorRole !== blockComponentRole) {
    return {
      sourceSnapshot: componentDraft,
      failedSnapshot: componentDraft,
      reason: `${formatNodePath({ rootDraft: componentDraft, nodeDraft: componentDraft })}: must be a ${blockComponentRole}.`,
    };
  }

  const stateFailed = validateBlockComponentState({
    blockComponentDraft: componentDraft,
    expectedState: {
      editorRole: blockComponentRole,
      ...separatorDefinition.blockComponent,
      customStorage: separatorStoragePattern,
    },
  });

  if (stateFailed) {
    return stateFailed;
  }

  const lineFailed = validateBlockComponentLine({
    blockComponentDraft: componentDraft,
    lineAttrsShape: {},
    lineAttrValidators: {},
  });

  if (lineFailed) {
    return lineFailed;
  }

  const domAttrsFailed = resolveDraftDOMAttrs({
    rootDraft: componentDraft,
    elementDraft: componentDraft,
    elementAttrsShape: {},
    elementAttrValidators: {},
  });

  if (domAttrsFailed) {
    return domAttrsFailed;
  }

  const { childNodes } = componentDraft;

  const htmlLayoutDraft = childNodes.at(0);

  if (childNodes.length !== 1 || htmlLayoutDraft?.editorRole !== htmlLayoutRole) {
    return {
      sourceSnapshot: componentDraft,
      failedSnapshot: componentDraft,
      reason: `${formatNodePath({ rootDraft: componentDraft, nodeDraft: componentDraft })}: must contain exactly one ${htmlLayoutRole}.`,
    };
  }

  const htmlLayoutStateFailed = validateHTMLLayoutState({
    componentDraft,
    htmlLayoutDraft,
    expectedState: {
      editorRole: htmlLayoutRole,
      localName: "hr",
      customStorage: null,
    },
  });

  if (htmlLayoutStateFailed) {
    return htmlLayoutStateFailed;
  }

  const htmlLayoutAttrsFailed = resolveDraftDOMAttrs({
    rootDraft: componentDraft,
    elementDraft: htmlLayoutDraft,
    elementAttrsShape: {},
    elementAttrValidators: {},
  });

  if (htmlLayoutAttrsFailed) {
    return htmlLayoutAttrsFailed;
  }

  if (htmlLayoutDraft.childNodes.length !== 0) {
    return {
      sourceSnapshot: componentDraft,
      failedSnapshot: htmlLayoutDraft,
      reason: `${formatNodePath({ rootDraft: componentDraft, nodeDraft: htmlLayoutDraft })}: must be empty.`,
    };
  }

  return null;
};
