import type { ComponentDraft, EditorNodeSnapshotValidation } from "@rangex/core";

export interface ValidateComponentParams {
  componentDraft: ComponentDraft;
}

export type ValidateComponentResult = EditorNodeSnapshotValidation;

export type ValidateComponentFn = (params: ValidateComponentParams) => ValidateComponentResult;

export interface ComponentValidator {
  name: string;
  validate: ValidateComponentFn;
}
