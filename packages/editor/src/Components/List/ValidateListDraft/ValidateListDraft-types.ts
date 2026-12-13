import type { ComponentDraft, ListDraft, ListItemDraft } from "@rangex/core";

import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

export interface ValidateListItemParams {
  componentDraft: ComponentDraft;
  listItemDraft: ListItemDraft;
}

export type ValidateListItemResult = ValidateComponentResult;

export interface ValidateListNodeParams {
  componentDraft: ComponentDraft;
  listDraft: ListDraft;
}

export type ValidateListNodeResult = ValidateComponentResult;

export interface ValidateListDraftParams extends ValidateComponentParams {}

export type ValidateListDraftResult = ValidateComponentResult;
