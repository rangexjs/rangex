import type { ComponentDraft, HTMLLayoutDraft, ListDraft, ListItemDraft } from "@rangex/core";

import type { ValidateComponentParams, ValidateComponentResult } from "#draft-validation";

import type { TodoListAttrValidators } from "../TodoListDOMAttrs";

export interface ValidateCheckboxParams {
  componentDraft: ComponentDraft;
  htmlLayoutDraft: HTMLLayoutDraft;
  attrValidators: TodoListAttrValidators;
}

export type ValidateCheckboxResult = ValidateComponentResult;

export interface ValidateTodoItemParams {
  componentDraft: ComponentDraft;
  listItemDraft: ListItemDraft;
  attrValidators: TodoListAttrValidators;
}

export type ValidateTodoItemResult = ValidateComponentResult;

export interface ValidateTodoListNodeParams {
  componentDraft: ComponentDraft;
  listDraft: ListDraft;
  attrValidators: TodoListAttrValidators;
}

export type ValidateTodoListNodeResult = ValidateComponentResult;

export interface ValidateTodoListDraftParams extends ValidateComponentParams {
  attrValidators: TodoListAttrValidators;
}

export type ValidateTodoListDraftResult = ValidateComponentResult;
