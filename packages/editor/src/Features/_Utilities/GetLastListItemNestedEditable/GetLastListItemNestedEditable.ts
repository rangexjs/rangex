import { nestedEditableRole, nestedEditableRoleSelector } from "@rangex/core";

import type {
  GetLastListItemNestedEditableParams,
  GetLastListItemNestedEditableResult,
} from "./GetLastListItemNestedEditable-types";

/*
 * Returns the NestedEditable of the list's last item, throwing if the list has no item or the item no NestedEditable.
 */
export const getLastListItemNestedEditable = ({
  list,
}: GetLastListItemNestedEditableParams): GetLastListItemNestedEditableResult => {
  const lastListItem = list.$$children.at(-1);

  if (!lastListItem) {
    throw new Error("LastListItem can't be undefined.");
  }

  const nestedEditable = lastListItem.$$querySelector(nestedEditableRoleSelector);

  if (nestedEditable?.$$editorRole !== nestedEditableRole) {
    throw new Error("NestedEditable's type is invalid.");
  }

  return nestedEditable;
};
