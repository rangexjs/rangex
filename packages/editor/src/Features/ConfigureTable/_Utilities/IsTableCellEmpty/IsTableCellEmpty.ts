import { nestedEditableRole, nestedEditableRoleSelector } from "@rangex/core";

import { isScopedEditableEmpty } from "#engine-links";

import type { IsTableCellEmptyParams, IsTableCellEmptyResult } from "./IsTableCellEmpty-types";

/*
 * Whether the TableCell's NestedEditable is empty: a single ContentLine holding nothing but the empty-line placeholder.
 */
export const isTableCellEmpty = ({ tableCell }: IsTableCellEmptyParams): IsTableCellEmptyResult => {
  const nestedEditable = tableCell.$$querySelector(nestedEditableRoleSelector);

  if (nestedEditable?.$$editorRole !== nestedEditableRole) {
    throw new Error("NestedEditable's type is invalid.");
  }

  const isEmpty = isScopedEditableEmpty({ scopedEditable: nestedEditable });

  return isEmpty;
};
