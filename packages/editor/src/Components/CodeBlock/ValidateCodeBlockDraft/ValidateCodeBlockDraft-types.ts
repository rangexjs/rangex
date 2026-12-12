import type {
  ComponentDraft,
  DetachedContextDraft,
  HTMLLayoutDraft,
  ListDraft,
  ListItemDraft,
} from "@rangex/core";

import type {
  ValidateComponentParams,
  ValidateComponentResult,
  ValidateStorageFn,
} from "#draft-validation";

import type { CodeBlockAttrValidators } from "../CodeBlockDOMAttrs";
import type { CodeBlockStorage } from "../CodeBlockStorage";

export interface ValidateLineNumberParams {
  componentDraft: ComponentDraft;
  detachedContextDraft: DetachedContextDraft;
  index: number;
}

export type ValidateLineNumberResult = ValidateComponentResult;

export interface ValidateListItemParams {
  componentDraft: ComponentDraft;
  listItemDraft: ListItemDraft;
  index: number;
}

export type ValidateListItemResult = ValidateComponentResult;

export interface ValidateListParams {
  componentDraft: ComponentDraft;
  listDraft: ListDraft;
}

export type ValidateListResult = ValidateComponentResult;

export interface ValidateCodeParams {
  componentDraft: ComponentDraft;
  htmlLayoutDraft: HTMLLayoutDraft;
}

export type ValidateCodeResult = ValidateComponentResult;

export interface ValidatePreParams {
  componentDraft: ComponentDraft;
  htmlLayoutDraft: HTMLLayoutDraft;
}

export type ValidatePreResult = ValidateComponentResult;

export interface ValidateCodeBlockDraftParams extends ValidateComponentParams {
  attrValidators: CodeBlockAttrValidators;
  validateStorage: ValidateStorageFn<CodeBlockStorage> | undefined;
}

export type ValidateCodeBlockDraftResult = ValidateComponentResult;
