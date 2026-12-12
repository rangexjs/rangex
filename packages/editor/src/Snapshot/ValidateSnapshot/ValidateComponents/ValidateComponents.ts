import { isComponentDraft } from "@rangex/core";

import { formatNodePath } from "#draft-validation";

import type {
  ValidateComponentsParams,
  ValidateComponentsResult,
} from "./ValidateComponents-types";

/*
 * Validates every component in the RootEditable, nested ones included, by the validator registered for its name. A
 * component without a validator is invalid. Fails on the first component that doesn't pass.
 */
export const validateComponents = ({
  rootEditableDraft,
  validatorsByName,
}: ValidateComponentsParams): ValidateComponentsResult => {
  const nodeDrafts = rootEditableDraft.queryAll(isComponentDraft);

  // queryAll's result isn't narrowed by its predicate
  const componentDrafts = nodeDrafts.filter(isComponentDraft);

  for (const componentDraft of componentDrafts) {
    const validate = validatorsByName.get(componentDraft.name);

    if (!validate) {
      return {
        sourceSnapshot: componentDraft,
        failedSnapshot: componentDraft,
        reason: `${formatNodePath({ rootDraft: componentDraft, nodeDraft: componentDraft })}: has no validator.`,
      };
    }

    const componentFailed = validate({ componentDraft });

    if (componentFailed) {
      return componentFailed;
    }
  }

  return null;
};
