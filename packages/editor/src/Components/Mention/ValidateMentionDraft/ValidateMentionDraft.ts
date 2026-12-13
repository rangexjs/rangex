import { inlineComponentRole, nestedEditableRole } from "@rangex/core";

import {
  formatNodePath,
  resolveDraftStorage,
  validateInlineComponentState,
  validateNestedEditableState,
} from "#draft-validation";

import { mentionDefinition } from "../MentionDefinition";
import { mentionStoragePattern } from "../MentionStorage";
import type {
  ValidateMentionDraftParams,
  ValidateMentionDraftResult,
} from "./ValidateMentionDraft-types";

/*
 * Validates a Mention and its NestedEditable, node by node: each node's own state, then its children. Its storage must
 * match mentionStoragePattern, then it's resolved by the consumer's validateStorage (see resolveDraftStorage). The
 * NestedEditable's content (its display text) is left to the engine's
 * validation, which checks it by the NestedEditable's settings.
 */
export const validateMentionDraft = ({
  componentDraft,
  validateStorage,
}: ValidateMentionDraftParams): ValidateMentionDraftResult => {
  if (componentDraft.editorRole !== inlineComponentRole) {
    return {
      sourceSnapshot: componentDraft,
      failedSnapshot: componentDraft,
      reason: `${formatNodePath({ rootDraft: componentDraft, nodeDraft: componentDraft })}: must be an ${inlineComponentRole}.`,
    };
  }

  const stateFailed = validateInlineComponentState({
    inlineComponentDraft: componentDraft,
    expectedState: {
      editorRole: inlineComponentRole,
      ...mentionDefinition.inlineComponent,
      domAttrs: {},
      customStorage: mentionStoragePattern,
    },
  });

  if (stateFailed) {
    return stateFailed;
  }

  const storageFailed = resolveDraftStorage({
    nodeDraft: componentDraft,
    storagePattern: mentionStoragePattern,
    validateStorage,
  });

  if (storageFailed) {
    return storageFailed;
  }

  const { childNodes } = componentDraft;

  const nestedEditableDraft = childNodes.at(0);

  if (childNodes.length !== 1 || nestedEditableDraft?.editorRole !== nestedEditableRole) {
    return {
      sourceSnapshot: componentDraft,
      failedSnapshot: componentDraft,
      reason: `${formatNodePath({ rootDraft: componentDraft, nodeDraft: componentDraft })}: must contain exactly one ${nestedEditableRole}.`,
    };
  }

  const nestedEditableFailed = validateNestedEditableState({
    componentDraft,
    nestedEditableDraft,
    expectedState: {
      editorRole: nestedEditableRole,
      ...mentionDefinition.nestedEditable,
      domAttrs: {},
      customStorage: null,
    },
  });

  if (nestedEditableFailed) {
    return nestedEditableFailed;
  }

  return null;
};
